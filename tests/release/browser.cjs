'use strict';
const assert=require('node:assert/strict');
const {writeFileSync}=require('node:fs');
const {join}=require('node:path');
const {chromium}=require('../browser/node_modules/playwright-core');
const {evidence}=require('./evidence.cjs');
const uploads=require('./uploads.cjs'),{gates}=require('./check.cjs');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const root=process.env.R1_RUNTIME,origin='https://sfd.fixture.test:'+process.env.R1_ORIGIN_PORT;
assert.equal(process.env.GITHUB_ACTIONS,'true');assert.equal(process.env.RUNNER_ENVIRONMENT,'github-hosted');
assert.match(process.env.SFD_R4_PROJECT||'',/^sfd-rorschach-[a-f0-9]{12}$/);
const report={schema_version:2,source:process.env.R1_SOURCE_REVISION,base:'c2b2900503381c6bce3d2ba677f54ee5ae23be85',
  scope:'owned_synthetic_only',rounds:[],negatives:[],history:[],gates:[],receipts:[],observed_utc:new Date().toISOString()};
const trace=evidence(origin);let browser;
const password=process.env.SFD_R1_FIXTURE_USER_PASSWORD;
function failure(error){return error.name==='TimeoutError'?'timeout':error.code==='ERR_ASSERTION'?'assertion':'fixture_error';}
async function api(page,path,method='GET',body){return page.evaluate(async({path,method,body})=>{
 const response=await fetch(path,{method,headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});
 return {status:response.status,body:await response.text(),retry:response.headers.get('Retry-After')};
},{path,method,body});}
async function login(page,user,secret,navigate=true){
 if(navigate)await page.goto(origin);await page.waitForFunction(()=>!logoutPending);
 // A restored own fixture session hides the sign-in form. Revoke only that
 // expected synthetic identity, reload, then genuinely test password login.
 const existing=await api(page,'/me');
 if(existing.status===200){assert.equal(JSON.parse(existing.body).username,user);assert.equal((await api(page,'/logout','POST')).status,200);await page.reload();}
 else assert.equal(existing.status,401);
 for(let attempt=0;attempt<2;attempt++){
  await page.locator('#username').fill(user);await page.locator('#password').fill(secret);
  const pending=page.waitForResponse(r=>new URL(r.url()).pathname==='/login');
  await page.getByRole('button',{name:'Sign In',exact:true}).click();const response=await pending;
  if(response.status()===200)break;
  assert.equal(response.status(),429);assert.equal(attempt,0);assert.equal(response.headers()['retry-after'],'60');await sleep(61000);
 }
 await page.locator('#logoutBtn').waitFor({state:'visible'});
}
async function issue(admin){const response=await api(admin,'/admin/registration-invitations','POST',{ttl_seconds:3600});assert.equal(response.status,201);return JSON.parse(response.body).url;}
async function register(page,url,user){
 await page.goto(url);assert.equal(await page.evaluate(()=>location.hash),'');
 await page.locator('#joinStart').click();await page.locator('#joinUsername').fill(user);await page.locator('#joinEmail').fill(user+'@example.invalid');
 for(let attempt=0;attempt<2;attempt++){
  await page.locator('#joinPassword').fill(password);await page.locator('#joinConfirm').fill(password);
  const pending=page.waitForResponse(r=>new URL(r.url()).pathname==='/registration-invitations/redeem');
  await page.locator('#joinSubmit').click();const response=await pending;
  if(response.status()===201)break;
  assert.equal(response.status(),429);assert.equal(attempt,0);assert.equal(response.headers()['retry-after'],'60');await sleep(61000);
 }
 await page.locator('#joinSignIn').waitFor({state:'visible'});await login(page,user,password);
 const who=JSON.parse((await api(page,'/me')).body);assert.equal(who.is_admin,false);assert.equal(who.environment_admin,false);
}
function observe(page,local){page.on('response',response=>{trace.record(response.url(),response.status());local?.record(response.url(),response.status());});}
async function history(admin,context){
 await admin.addInitScript(()=>{window.__r5Persisted=false;addEventListener('pageshow',event=>{window.__r5Persisted=event.persisted;});});
 const item={name:'administrator_actual_bfcache',passed:false,phase:'login'};
 const second={name:'administrator_other_tab_logout_history',passed:false,executed:false};
 try{
  await login(admin,'admin',process.env.SFD_R1_FIXTURE_PASSWORD);await admin.locator('#registrationAdminPanel').waitFor({state:'visible'});
  item.phase='issue';const issued=admin.waitForResponse(r=>new URL(r.url()).pathname==='/admin/registration-invitations'&&r.request().method()==='POST');
  await admin.locator('#registrationIssue').click();assert.equal((await issued).status(),201);await admin.locator('#registrationReceipt').waitFor({state:'visible'});
  item.phase='restore';await admin.goto(origin+'/join');const fresh=admin.waitForResponse(r=>new URL(r.url()).pathname==='/me');await admin.goBack({waitUntil:'commit'});
  item.fresh_identity=(await fresh).status()===200;item.persisted=await admin.evaluate(()=>window.__r5Persisted===true);item.receipt_cleared=await admin.locator('#registrationURL').inputValue()==='';
  item.passed=item.persisted&&item.receipt_cleared&&item.fresh_identity;item.phase='complete';second.executed=true;
  second.phase='other_tab_logout';await admin.goto(origin+'/join');const other=await context.newPage();await other.goto(origin);assert.equal((await api(other,'/logout','POST')).status,200);await other.close();
  const rejected=admin.waitForResponse(r=>new URL(r.url()).pathname==='/me');await admin.goBack({waitUntil:'commit'});await admin.locator('#loginScreen').waitFor({state:'visible'});
  second.persisted=await admin.evaluate(()=>window.__r5Persisted===true);second.fresh_identity_rejected=(await rejected).status()===401;
  second.authority_cleared=await admin.locator('#registrationURL').inputValue()===''&&!await admin.locator('#registrationAdminPanel').isVisible();
  second.passed=second.fresh_identity_rejected&&second.authority_cleared;second.phase='complete';
 }catch(error){(second.executed?second:item).failure=failure(error);}finally{report.history.push(item,second);}
 const recipient={name:'recipient_actual_bfcache',passed:false,phase:'administrator_login'};const guest=await browser.newContext();const page=await guest.newPage();observe(page);
 try{
  await login(admin,'admin',process.env.SFD_R1_FIXTURE_PASSWORD);const url=await issue(admin);
  await page.addInitScript(()=>{window.__r5Persisted=false;addEventListener('pageshow',event=>{window.__r5Persisted=event.persisted;});});
  recipient.phase='navigate';await page.goto(url);await page.locator('#joinStart').click();await page.locator('#joinPassword').fill(password);
  await page.goto(origin);recipient.phase='restore';await page.goBack({waitUntil:'commit'});
  await page.waitForFunction(()=>window.__r5Persisted===true,{},{timeout:5000});recipient.persisted=await page.evaluate(()=>window.__r5Persisted===true);
  recipient.authority_cleared=!await page.locator('#joinStart').isVisible()&&await page.locator('#joinPassword').inputValue()==='';
  recipient.passed=recipient.persisted&&recipient.authority_cleared;recipient.phase='complete';
 }catch(error){recipient.failure=failure(error);recipient.persisted=await page.evaluate(()=>window.__r5Persisted===true).catch(()=>false);}finally{await guest.close();report.history.push(recipient);}
}
async function main(){
 const launch={env:{...process.env,HOME:join(root,'r4-browser-home')},args:['--host-resolver-rules=MAP sfd.fixture.test 127.0.0.1','--no-proxy-server']};
 // Preserve the original R4 browser mode for Issue68 repetition.
 browser=await chromium.launch(launch);report.reliability_browser_version=browser.version();report.reliability_mode='r4_headless_shell';
 let context=await browser.newContext();let admin=await context.newPage();observe(admin);
 await login(admin,'admin',process.env.SFD_R1_FIXTURE_PASSWORD);
  await uploads({browser,origin,password,login,register,issue,api,observe,admin,report});
 await context.close();await browser.close();
 // Use a separate full Chromium process for actual BFCache, not the shell.
 browser=await chromium.launch({...launch,channel:'chromium',ignoreDefaultArgs:['--disable-back-forward-cache']});
 report.history_browser_version=browser.version();report.bfcache_default_disable_removed=true;
 context=await browser.newContext();admin=await context.newPage();observe(admin);
 await history(admin,context);await context.close();
  report.gates=gates(report);
}
main().catch(error=>{report.collection_failure=failure(error);process.exitCode=1;}).finally(async()=>{
 if(browser)await browser.close();report.receipts=trace.snapshot();writeFileSync(join(root,'r5-qualification.json'),JSON.stringify(report,null,2),{mode:0o600});
 console.log('R5 bounded evidence collected:',JSON.stringify({rounds:report.rounds.map(({index,mode,passed})=>({index,mode,passed})),gates:report.gates}));
});
