// server.go - HTTP server wiring and lifecycle for Secure File Drop.
//
// Registers routes, configures dependencies, and exposes Start/Shutdown.
// Keeps handler logic modular for testability.

package server

import (
	"context"
	"database/sql"
	"encoding/json"
	"net"
	"net/http"
	"sync"
	"time"

	"github.com/minio/minio-go/v7"
)

// BuildInfo contains build-time metadata embedded into the server.
//
// Version is a semantic version string and Commit is the short git
// commit hash used to build the binary. These values are exposed by
// the /version endpoint and can be used for debugging and telemetry.
type BuildInfo struct {
	Version string
	Commit  string
}

// Config contains dependency injection and runtime settings for Server.
//
// Addr is the listen address (e.g. ":8080"). Auth holds middleware
// and session handling configuration. DB is a live *sql.DB connection.
// EmailSvc is optional; when nil, a service is constructed from env.
// BaseURL is the publicly reachable URL used in emails and link generation.
type Config struct {
	Addr                    string // e.g. ":8080"
	Build                   BuildInfo
	Auth                    AuthConfig
	DB                      *sql.DB
	EmailSvc                *EmailService
	BaseURL                 string // Base URL for email links (e.g. "http://localhost:8080")
	Resumable               ResumableConfig
	ManagedLinks            bool // Opt-in only after schema15 and private Rorschach gates.
	RegistrationInvitations bool // Opt-in only after the schema16 gate.
}

// Server wires HTTP routes to handlers and holds external dependencies.
//
// It exposes Start and Shutdown to manage lifecycle in tests and in the
// production entrypoint. The struct is intentionally simple; most logic
// resides in handler functions to keep unit-testing straightforward.
type Server struct {
	cleanupCtx      context.Context
	cleanupCancel   context.CancelFunc
	requestCancel   context.CancelFunc
	requests        sync.WaitGroup
	requestMu       sync.Mutex
	closing         bool
	httpServer      *http.Server
	db              *sql.DB
	minio           *minio.Client
	bucket          string
	cleanupDone     chan struct{}
	resumable       *r2Service
	authCfg         AuthConfig // Store auth config for getCurrentUser
	emailSvc        *EmailService
	csrf            *CSRFProtection        // CSRF token management
	accountLockout  *AccountLockout        // Account lockout manager
	shutdownChan    chan struct{}          // Signal for graceful shutdown
	circuitBreakers *CircuitBreakerManager // Circuit breakers for external dependencies
}

// New constructs and returns a Server, registers routes, and validates
// critical dependencies (MinIO). It panics early if required dependencies
// are missing to avoid running in a half-configured state.
func New(cfg Config) *Server {
	if cfg.RegistrationInvitations && (!cfg.ManagedLinks || cfg.Resumable.MaxFileBytes <= 0) {
		panic("registration invitations require their original enabled configuration")
	}
	cfg.Auth.RegistrationInvitations = cfg.RegistrationInvitations
	if _, err := publicOrigin(); err != nil {
		panic("invalid SFD_PUBLIC_BASE_URL")
	}
	if _, err := maxRequestBytes(); err != nil {
		panic("invalid upload envelope configuration")
	}
	mux := http.NewServeMux()

	// Initialize CSRF protection (24-hour token TTL)
	csrf := NewCSRFProtection(24 * time.Hour)

	// Initialize account lockout (5 attempts, 15min lockout, 10min window)
	accountLockout := NewAccountLockout(5, 15*time.Minute, 10*time.Minute)

	// Initialize email service if not provided
	if cfg.EmailSvc == nil {
		emailCfg := LoadEmailConfig()
		cfg.EmailSvc = NewEmailService(emailCfg)
	}

	// Set default base URL if not provided
	if cfg.BaseURL == "" {
		cfg.BaseURL = "http://localhost:8080"
	}

	// Minimal web UI (Milestone 7): serves the SPA and static assets.
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/" {
			http.NotFound(w, r)
			return
		}
		http.ServeFile(w, r, "/app/web/static/index.html")
	})
	mux.Handle("/static/", http.StripPrefix("/static/", http.FileServer(http.Dir("/app/web/static"))))

	mc, bucket, err := newMinioClient()
	if err != nil {
		// fail fast: uploads depend on MinIO; do not start in a half-configured state
		panic(err)
	}

	// Health endpoint: process liveness (does not check dependencies).
	mux.HandleFunc("/health", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]any{
			"status": "ok",
		})
	})

	// Ready endpoint: comprehensive dependency readiness checks with detailed status.
	// Returns 200 OK if all dependencies are healthy, 503 if any are unhealthy.
	// Provides detailed status for each component (postgres, minio) with latency.
	mux.HandleFunc("/ready", func(w http.ResponseWriter, r *http.Request) {
		type ComponentStatus struct {
			Status  string `json:"status"` // "ok" or "error"
			Message string `json:"message,omitempty"`
			Latency int64  `json:"latency_ms,omitempty"`
		}

		response := map[string]any{
			"status":     "ok",
			"components": map[string]ComponentStatus{},
		}

		overallOK := true

		// Check Postgres
		if cfg.DB == nil {
			response["components"].(map[string]ComponentStatus)["postgres"] = ComponentStatus{
				Status:  "error",
				Message: "not configured",
			}
			overallOK = false
		} else {
			ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second)
			defer cancel()

			start := time.Now()
			err := cfg.DB.PingContext(ctx)
			latency := time.Since(start).Milliseconds()

			if err != nil {
				response["components"].(map[string]ComponentStatus)["postgres"] = ComponentStatus{
					Status:  "error",
					Message: "postgres unavailable",
					Latency: latency,
				}
				overallOK = false
			} else {
				response["components"].(map[string]ComponentStatus)["postgres"] = ComponentStatus{
					Status:  "ok",
					Latency: latency,
				}
			}
		}

		// Check MinIO
		ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second)
		defer cancel()

		start := time.Now()
		exists, err := mc.BucketExists(ctx, bucket)
		latency := time.Since(start).Milliseconds()

		if err != nil || !exists {
			msg := "bucket not found"
			if err != nil {
				msg = "storage unavailable"
			}
			response["components"].(map[string]ComponentStatus)["minio"] = ComponentStatus{
				Status:  "error",
				Message: msg,
				Latency: latency,
			}
			overallOK = false
		} else {
			response["components"].(map[string]ComponentStatus)["minio"] = ComponentStatus{
				Status:  "ok",
				Latency: latency,
			}
		}

		nativeCtx, nativeCancel := context.WithTimeout(r.Context(), time.Second)
		nativeErr := hashToolReady(nativeCtx)
		nativeCancel()
		if nativeErr != nil {
			overallOK = false
			response["components"].(map[string]ComponentStatus)["native_hash"] = ComponentStatus{Status: "error", Message: "native hash unavailable"}
		} else {
			response["components"].(map[string]ComponentStatus)["native_hash"] = ComponentStatus{Status: "ok"}
		}

		// Set overall status
		if !overallOK {
			response["status"] = "degraded"
		}

		w.Header().Set("Content-Type", "application/json")
		if overallOK {
			w.WriteHeader(http.StatusOK)
		} else {
			w.WriteHeader(http.StatusServiceUnavailable)
		}
		_ = json.NewEncoder(w).Encode(response)
	})

	// Version endpoint (no secrets): exposes build info for debugging.
	mux.HandleFunc("/version", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]any{
			"version": cfg.Build.Version,
			"commit":  cfg.Build.Commit,
		})
	})

	// Config endpoint (public): exposes client-side configuration such as
	// maximum upload size in bytes.
	mux.HandleFunc("/config", func(w http.ResponseWriter, _ *http.Request) {
		maxBytes, _ := maxUploadBytes()
		result := map[string]any{"max_upload_bytes": maxBytes, "managed_links_enabled": cfg.ManagedLinks}
		result["registration_invitations_enabled"] = cfg.RegistrationInvitations
		if cfg.Resumable.MaxFileBytes > 0 {
			result["resumable_max_bytes"] = cfg.Resumable.MaxFileBytes
			result["resumable_chunk_bytes"] = r2ChunkBytes
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(result)
	})

	// Prometheus metrics endpoint (public for scraping by Prometheus)
	mux.Handle("/metrics/prometheus", PrometheusMetricsHandler())

	// Metrics endpoint (protected): includes disk usage stats in addition to
	// in-memory application counters.
	mux.Handle("/metrics", cfg.Auth.requireAdmin(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		snapshot := GetMetrics().Snapshot()

		// Add disk usage statistics from database
		var totalBytes, totalFiles int64
		ctx, cancel := sqlContext(r.Context())
		defer cancel()
		err := cfg.DB.QueryRowContext(ctx, `
			SELECT
				COALESCE(SUM(size_bytes), 0) as total_bytes,
				COUNT(*) as total_files
			FROM files
			WHERE status IN ('stored', 'hashed', 'ready')
		`).Scan(&totalBytes, &totalFiles)

		if err == nil {
			snapshot.StorageTotalBytes = totalBytes
			snapshot.StorageTotalFiles = totalFiles
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(snapshot)
	})))

	// Login endpoint (POST JSON {username,password})
	mux.HandleFunc("/login", cfg.Auth.loginHandler())

	// CSRF token endpoint (GET) - returns token for authenticated sessions
	mux.Handle("/csrf-token", cfg.Auth.requireAuth(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		cookie, err := r.Cookie("sfd_session")
		if err != nil {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}

		token, err := csrf.GetToken(cookie.Value)
		if err != nil {
			http.Error(w, "failed to generate CSRF token", http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]string{
			"csrf_token": token,
		})
	})))

	// Logout endpoint (POST) clears session cookie
	mux.HandleFunc("/logout", cfg.Auth.logoutHandler())

	// Register endpoint (POST JSON {email,username,password})
	mux.HandleFunc("/register", cfg.RegisterHandler)
	if cfg.RegistrationInvitations {
		mux.HandleFunc("/admin/registration-invitations", cfg.registrationInvitationsHandler)
		mux.HandleFunc("DELETE /admin/registration-invitations/{id}", cfg.revokeRegistrationInvitation)
		mux.HandleFunc("/registration-invitations/redeem", cfg.RedeemRegistrationInvitation)
		mux.HandleFunc("/join", registrationPage)
	}

	// Email verification endpoint (GET /verify?token={token})
	mux.HandleFunc("/verify", cfg.VerifyEmailHandler)

	// Password reset request (POST JSON {email}) - strict rate limiting
	// 5 requests per 15 minutes per IP to prevent email enumeration and spam
	resetRateLimiter := newRateLimiter(5, 15*time.Minute)
	mux.Handle("/reset-password-request", resetRateLimiter.middleware(http.HandlerFunc(passwordResetUnavailable)))

	// Password reset completion (POST JSON {token, new_password})
	// 10 attempts per hour to prevent token brute-force
	resetCompleteLimiter := newRateLimiter(10, time.Hour)
	mux.Handle("/reset-password", resetCompleteLimiter.middleware(http.HandlerFunc(cfg.ResetPasswordHandler)))

	// Protected endpoint for user info (includes admin status for UI).
	mux.Handle("/me", cfg.Auth.meHandler())

	// Create file record (metadata only): step 1 in upload lifecycle
	// (pending -> stored -> hashed -> ready/failed).
	// Registered below after the shared owned-file handler is available.

	// Stream upload to MinIO (pending -> stored).
	mux.Handle("/upload", cfg.uploadHandler(cfg.DB, mc, bucket))
	var resumable *r2Service
	if cfg.Resumable.MaxFileBytes > 0 {
		resumable = &r2Service{
			db: cfg.DB, store: r2ObjectStore{client: mc, bucket: bucket}, config: cfg.Resumable,
			slots: make(chan []byte, 4), wake: make(chan struct{}, 1),
		}
		for range cap(resumable.slots) {
			resumable.slots <- nil
		}
		resumable.endpoints(mux, cfg.Auth)
	}

	// Create signed links. Managed links require explicit schema15 opt-in.
	mux.Handle("/links", cfg.createLinkHandler(cfg.DB))
	if cfg.ManagedLinks {
		mux.Handle("GET /managed-links", cfg.listManagedLinksHandler(cfg.DB))
		mux.Handle("DELETE /managed-links/{id}", cfg.revokeManagedLinkHandler(cfg.DB))
	}

	// Preserve the legacy direct-byte API. New browser links may opt in to
	// a generic landing with an explicit POST before any file data is returned.
	download := cfg.downloadHandler(cfg.DB, mc, bucket)
	mux.Handle("/download", download)
	mux.HandleFunc("/share", sharePageHandler)
	mux.Handle("/share-download", shareDownloadFormHandler(download))
	// Recipient invitation links are not unauthenticated file download tokens.
	mux.Handle("/invitations", newRateLimiter(12, time.Hour).middleware(cfg.createInvitationHandler(cfg.DB)))
	mux.HandleFunc("/receive", receiveInvitationPage)
	mux.Handle("/receive-download", newRateLimiter(12, time.Minute).middleware(cfg.recipientDownloadHandler(cfg.DB, mc, bucket)))

	// Wrap middleware stack (order matters - innermost to outermost):
	// 1. Compression (compress responses)
	// 2. Security headers (add security headers)
	// 3. Per-endpoint rate limiting (specialized limits)
	// 4. Global rate limiting (general limits)
	// 5. Logging (log requests/responses)
	// 6. Tracing (add correlation IDs)

	endpointRateLimiter := NewEndpointRateLimiter()

	var handler http.Handler = mux
	handler = sameOriginMiddleware(handler)
	handler = CompressionMiddleware(handler)
	handler = securityHeadersMiddleware(handler)
	handler = endpointRateLimiter.Middleware(handler)
	handler = loggingMiddleware(handler)
	handler = TracingMiddleware(handler)

	s := &http.Server{
		Addr:              cfg.Addr,
		Handler:           handler,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       5 * time.Minute,
		WriteTimeout:      31 * time.Minute,
		IdleTimeout:       time.Minute,
	}

	// Initialize circuit breakers for external dependencies
	circuitBreakers := NewCircuitBreakerManager()
	circuitBreakers.GetOrCreate("database", 5, 30*time.Second)
	circuitBreakers.GetOrCreate("minio", 5, 30*time.Second)
	circuitBreakers.GetOrCreate("smtp", 3, 60*time.Second)

	cleanupCtx, cleanupCancel := context.WithCancel(context.Background())
	srv := &Server{
		cleanupCtx: cleanupCtx, cleanupCancel: cleanupCancel,
		httpServer:      s,
		db:              cfg.DB,
		minio:           mc,
		bucket:          bucket,
		cleanupDone:     make(chan struct{}),
		resumable:       resumable,
		authCfg:         cfg.Auth,
		emailSvc:        cfg.EmailSvc,
		csrf:            csrf,
		accountLockout:  accountLockout,
		shutdownChan:    make(chan struct{}),
		circuitBreakers: circuitBreakers,
	}

	requestCtx, requestCancel := context.WithCancel(context.Background())
	srv.requestCancel = requestCancel
	s.BaseContext = func(net.Listener) context.Context { return requestCtx }
	s.Handler = http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		srv.requestMu.Lock()
		if srv.closing {
			srv.requestMu.Unlock()
			http.Error(w, "shutting down", http.StatusServiceUnavailable)
			return
		}
		srv.requests.Add(1)
		srv.requestMu.Unlock()
		defer srv.requests.Done()
		handler.ServeHTTP(w, r)
	})

	// The inherited resumable implementation has not been accepted and does
	// not participate in the shared file transaction protocol. Keep its source
	// and records intact, but fail closed at the existing authenticated routes.
	unsupportedResumable := cfg.Auth.requireAuth(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if _, err := cfg.Auth.getCurrentUser(r); err != nil {
			writeAuthError(w, err)
			return
		}
		http.Error(w, "resumable uploads are not accepted in this baseline", http.StatusNotImplemented)
	}))
	mux.Handle("/upload/resumable", unsupportedResumable)
	mux.Handle("/upload/resumable/", unsupportedResumable)

	// Admin endpoints (protected) - only accessible by admin users
	mux.Handle("/admin/files", cfg.Auth.requireAdmin(http.HandlerFunc(srv.AdminListFilesHandler)))
	mux.HandleFunc("/admin/files/", func(w http.ResponseWriter, r *http.Request) {
		cfg.Auth.requireAdmin(http.HandlerFunc(srv.AdminDeleteFileHandler)).ServeHTTP(w, r)
	})
	mux.Handle("/admin/cleanup", cfg.Auth.requireAdmin(http.HandlerFunc(srv.AdminManualCleanupHandler)))

	// User endpoints (protected) - show user's own files
	ownedFiles := cfg.Auth.requireAuth(http.HandlerFunc(srv.UserFilesHandler))
	createFile := cfg.createFileHandler(cfg.DB)
	// The reviewed companion verifies completion through GET /files. Reuse
	// exactly the existing UUID-scoped listing; never expose the admin list.
	mux.Handle("/files", http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodGet {
			ownedFiles.ServeHTTP(w, r)
			return
		}
		createFile.ServeHTTP(w, r)
	}))
	mux.Handle("/user/files", ownedFiles)
	mux.HandleFunc("/user/files/", func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodGet {
			cfg.Auth.requireAuth(http.HandlerFunc(srv.UserFileStatusHandler)).ServeHTTP(w, r)
			return
		}
		cfg.Auth.requireAuth(http.HandlerFunc(srv.UserDeleteFileHandler)).ServeHTTP(w, r)
	})

	// User quota endpoint (protected)
	mux.Handle("/quota", cfg.Auth.requireAuth(http.HandlerFunc(srv.UserQuotaHandler)))

	return srv
}

// Start begins serving HTTP on the configured address and starts background jobs.
// It blocks until the listener returns an error or Shutdown is called.
func (s *Server) Start() error {
	// Start cleanup job in background
	cleanupCfg := GetCleanupConfigFromEnv(s.db, s.minio, s.bucket)
	defer s.cleanupCancel()
	go func() {
		defer close(s.cleanupDone)
		var workers sync.WaitGroup
		if s.resumable != nil {
			for range 2 {
				workers.Go(func() { s.resumable.work(s.cleanupCtx) })
			}
		}
		StartCleanupJob(s.cleanupCtx, cleanupCfg)
		workers.Wait()
	}()
	ln, err := net.Listen("tcp", s.httpServer.Addr)
	if err != nil {
		s.cleanupCancel()
		return err
	}
	return s.httpServer.Serve(ln)
}

// Shutdown gracefully shuts down the HTTP server and background jobs
// using the provided context (respecting the deadline/timeout supplied by the caller).
func (s *Server) Shutdown(ctx context.Context) error {
	s.cleanupCancel()
	// Allow short transfers to drain, then cancel active handlers and leave the
	// caller's remaining budget for upload compensation and background cleanup.
	grace, cancel := context.WithTimeout(ctx, 5*time.Second)
	err := s.httpServer.Shutdown(grace)
	cancel()
	s.requestMu.Lock()
	s.closing = true
	s.requestMu.Unlock()
	s.requestCancel()
	if err != nil {
		_ = s.httpServer.Close()
	}
	done := make(chan struct{})
	go func() { s.requests.Wait(); close(done) }()
	select {
	case <-done:
	case <-ctx.Done():
		return ctx.Err()
	}
	select {
	case <-s.cleanupDone:
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}
