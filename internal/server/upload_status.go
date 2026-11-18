package server

import (
	"database/sql"
	"encoding/json"
	"errors"
	"net/http"
	"strings"

	"github.com/google/uuid"
)

// UserFileStatusHandler reads one exact owned identity, including files outside
// the listing's latest-100 window. Missing and foreign identities are identical.
func (s *Server) UserFileStatusHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		w.Header().Set("Allow", http.MethodGet)
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}
	owner, err := s.authCfg.getCurrentUser(r)
	if err != nil {
		writeAuthError(w, err)
		return
	}
	id, err := uuid.Parse(strings.TrimPrefix(r.URL.Path, "/user/files/"))
	if err != nil {
		http.Error(w, "Invalid file ID", http.StatusBadRequest)
		return
	}
	var status struct {
		ID        string `json:"id"`
		SizeBytes int64  `json:"size_bytes"`
		Status    string `json:"status"`
		SHA256Hex string `json:"sha256_hex"`
	}
	ctx, cancel := sqlContext(r.Context())
	defer cancel()
	err = s.db.QueryRowContext(ctx, `SELECT id, size_bytes, status, COALESCE(sha256_hex,'')
		FROM files WHERE id=$1 AND user_id::text=$2`, id, owner).
		Scan(&status.ID, &status.SizeBytes, &status.Status, &status.SHA256Hex)
	if errors.Is(err, sql.ErrNoRows) {
		http.NotFound(w, r)
		return
	}
	if err != nil {
		http.Error(w, "File status unavailable", http.StatusServiceUnavailable)
		return
	}
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(status)
}
