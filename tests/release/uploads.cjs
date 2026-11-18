'use strict';
const assert=require('node:assert/strict'),{readFileSync}=require('node:fs'),{createHash,randomUUID}=require('node:crypto');
const {interception}=require('./interception.cjs'),{evidence}=require('./evidence.cjs');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const failure=e=>e.name==='TimeoutError'?'timeout':e.code==='ERR_ASSERTION'?'assertion':'fixture_error';
module.exports=async function uploads({browser,origin,password,login,register,issue,api,observe,admin,report}){
  const owned=new Map();
  async function setup(context,mode,readbackFault){
    const page=await context.newPage(),receipts=evidence(origin);observe(page,receipts);
    const counts={metadata:0,upload:0,links:0,status:0};let resolveIdentity,id;
    const identity=new Promise(resolve=>resolveIdentity=resolve);
    page.on('request',request=>{const url=new URL(request.url());if(url.origin!==origin)return;
      if(request.method()==='POST'){
        if(url.pathname==='/files')counts.metadata++;
        if(url.pathname==='/upload')counts.upload++;
        if(url.pathname==='/links')counts.links++;
      }
      if(request.method()==='GET'&&url.pathname==='/user/files/'+id)counts.status++;
    });
    page.on('response',response=>{if(new URL(response.url()).pathname==='/files'&&response.request().method()==='POST'&&response.status()===201){
      response.json().then(row=>{if(!id){id=row.id;resolveIdentity(id);}}).catch(()=>resolveIdentity(''));
    }});
    const hook=mode==='normal'?null:await interception(await context.newCDPSession(page),{origin,identity,mode,readbackFault});
    return {page,hook,counts,receipts,id:()=>id,finishIdentity:()=>resolveIdentity('')};
  }
  async function close(h,outcome){
    h.finishIdentity();if(h.hook){h.hook.releaseReadback(true);outcome.interception=await h.hook.close();}
    outcome.interception_error=outcome.interception?.interception_error||false;
    outcome.counts={...h.counts};outcome.receipts=h.receipts.snapshot();
    if(outcome.interception_error)outcome.passed=false;
  }
  for(let index=1;index<=6;index++){
    const mode=index===3?'delayed':index===4?'lost_response':'normal';
    const context=await browser.newContext({viewport:index%2?{width:390,height:844}:{width:1280,height:900},acceptDownloads:true});
    const h=await setup(context,mode),page=h.page,outcome={index,mode,passed:false};const started=performance.now();
    try{
      const user='r5_fixture_'+index,payload=Buffer.from(('Bounded synthetic R5 round '+index+'.\n').repeat(64));
      const expected=createHash('sha256').update(payload).digest('hex');
      outcome.phase='registration';await register(page,await issue(admin),user);
      outcome.phase='upload';const uploadStarted=performance.now();
      await page.locator('#fileInput').setInputFiles({name:'r5-owned-'+index+'.txt',mimeType:'text/plain',buffer:payload});
      // Preserve the original 30-second receipt bound, including recovery.
      await page.locator('#linkContainer.show').waitFor({timeout:30000});
      outcome.receipt_ms=Math.round(performance.now()-uploadStarted);
      outcome.automatic_readback=h.counts.status>0;
      outcome.ui_false_failure=await page.locator('#uploadAlert').evaluate(n=>n.textContent.includes('Upload failed:'));
      assert.ok(uuid.test(h.id()));owned.set(user,h.id());
      if(mode==='delayed')assert.ok(outcome.receipt_ms>=1500);
      if(mode==='lost_response'){assert.equal(outcome.automatic_readback,true);assert.equal(outcome.ui_false_failure,false);}
      outcome.phase='readback';const response=await api(page,'/user/files/'+h.id());assert.equal(response.status,200);
      const row=JSON.parse(response.body);assert.equal(row.id,h.id());assert.equal(row.status,'hashed');assert.equal(row.size_bytes,payload.length);assert.equal(row.sha256_hex,expected);
      outcome.committed_and_hashed=true;
      const link=await page.locator('#downloadLink').inputValue();assert.equal(new URL(link).origin,origin);
      outcome.phase='download';const download=await context.newPage();observe(download);
      try{await download.goto(link);const pending=download.waitForEvent('download');await download.getByRole('button',{name:'Download file',exact:true}).click();
        assert.deepEqual(readFileSync(await(await pending).path()),payload);outcome.byte_equal_download=true;
      }finally{await download.close();}
      assert.equal(h.counts.metadata,1);assert.equal(h.counts.upload,1);assert.equal(h.counts.links,1);
      outcome.passed=true;outcome.phase='complete';
    }catch(error){outcome.failure=failure(error);}finally{
      await close(h,outcome);outcome.elapsed_ms=Math.round(performance.now()-started);await context.close();report.rounds.push(outcome);
    }
  }
  const modes=[['genuinely_failed_body','failed_body'],['uncommitted_pending','uncommitted'],
    ['unavailable_readback','lost_response','unavailable'],['http503_readback','lost_response','503'],
    ['logout_during_readback','lost_response','hold'],['account_switch_during_readback','lost_response','hold']];
  for(const [name,mode,readbackFault] of modes){
    const context=await browser.newContext(),h=await setup(context,mode,readbackFault),page=h.page;
    const outcome={name,passed:false,phase:'login'};const started=performance.now();
    try{
      await login(page,'r5_fixture_1',password);
      outcome.phase='upload';await page.locator('#fileInput').setInputFiles({name:'r5-negative-'+name+'.txt',mimeType:'text/plain',buffer:Buffer.from('Owned negative fixture.\n')});
      if(readbackFault==='hold'){
        await Promise.race([h.hook.readbackPaused,sleep(30000).then(()=>{throw Object.assign(Error(),{name:'TimeoutError'});})]);
        outcome.phase='session_change';await page.evaluate(()=>window.__r5SameDocument=true);
        await page.locator('#logoutBtn').click();await page.locator('#loginScreen').waitFor({state:'visible'});
        await page.waitForFunction(()=>!logoutPending);
        if(name==='account_switch_during_readback'){
          await login(page,'r5_fixture_2',password,false);
          assert.equal(await page.evaluate(()=>window.__r5SameDocument),true);outcome.same_document_switch=true;
        }
        h.hook.releaseReadback(true);await sleep(300);
        assert.equal(await page.locator('#linkContainer').evaluate(n=>n.classList.contains('show')),false);
        assert.equal(await page.locator('#downloadLink').inputValue(),'');
        assert.equal(await page.locator('#uploadAlert').textContent(),'');
        if(name==='account_switch_during_readback'){
          assert.equal((await api(page,'/user/files/'+h.id())).status,404);
          assert.equal(await page.evaluate(id=>myFilesAll.some(row=>row.id===id),h.id()),false);
        }else assert.equal((await api(page,'/user/files/'+h.id())).status,401);
        outcome.previous_authority_cleared=true;
      }else{
        await page.waitForFunction(()=>!uploadInProgress);
        const text=await page.locator('#uploadAlert').textContent();
        if(mode==='failed_body'){assert.match(text,/server verified that this upload failed/);outcome.server_failed=true;}
        else{assert.match(text,/Upload result unconfirmed/);outcome.unconfirmed=true;}
        assert.equal(await page.locator('#linkContainer').evaluate(n=>n.classList.contains('show')),false);
        const before={...h.counts};
        if(mode!=='failed_body'){
          await page.evaluate(()=>uploadFile());await sleep(100);
          assert.equal(h.counts.metadata,before.metadata);assert.equal(h.counts.upload,before.upload);assert.equal(h.counts.links,0);
          outcome.repeated_action_did_not_resend=true;
        }
      }
      // End fault injection before independent authoritative assertions.
      await close(h,outcome);
      if(readbackFault==='hold'){
        assert.equal(outcome.interception.owner_cancelled,true);
        if(name==='account_switch_during_readback'){
          const who=await api(page,'/me');assert.equal(JSON.parse(who.body).username,'r5_fixture_2');
          assert.equal((await api(page,'/logout','POST')).status,200);await page.reload();
        }
        await login(page,'r5_fixture_1',password);
      }
      const status=await api(page,'/user/files/'+h.id());assert.equal(status.status,200);
      const row=JSON.parse(status.body);assert.equal(row.id,h.id());
      assert.equal(row.status,mode==='failed_body'?'failed':mode==='uncommitted'?'pending':'hashed');
      if(mode==='failed_body')assert.equal(outcome.interception.upload_status,400);
      else if(mode!=='uncommitted')assert.equal(outcome.interception.upload_status,200);
      outcome.authoritative_state=row.status;
      assert.equal(h.counts.metadata,1);assert.equal(h.counts.upload,1);assert.equal(h.counts.links,0);
      if(readbackFault==='unavailable'){
        const before={...h.counts};await page.reload();await page.waitForFunction(()=>isLoggedIn);await sleep(300);
        assert.equal(h.counts.metadata,before.metadata);assert.equal(h.counts.upload,before.upload);assert.equal(h.counts.links,0);
        outcome.reload_did_not_resend=true;
      }
      outcome.passed=!outcome.interception_error;outcome.phase='complete';
    }catch(error){outcome.failure=failure(error);}finally{
      if(!outcome.interception)await close(h,outcome);
      outcome.elapsed_ms=Math.round(performance.now()-started);await context.close();report.negatives.push(outcome);
    }
  }
  const check={name:'owner_scoped_status_security',passed:false,interception_error:false};
  const context=await browser.newContext(),page=await context.newPage();observe(page);
  try{
    const id=owned.get('r5_fixture_1');assert.ok(uuid.test(id));await page.goto(origin);
    assert.equal((await api(page,'/user/files/'+id)).status,401);
    await login(page,'r5_fixture_2',password);
    const foreign=await api(page,'/user/files/'+id),missing=await api(page,'/user/files/'+randomUUID());
    assert.equal(foreign.status,404);assert.equal(missing.status,404);assert.equal(foreign.body,missing.body);
    assert.equal((await api(page,'/user/files/not-a-uuid')).status,400);
    assert.equal((await api(admin,'/user/files/'+id)).status,403);
    check.passed=true;
  }catch(error){check.failure=failure(error);}finally{await context.close();report.negatives.push(check);}
};
