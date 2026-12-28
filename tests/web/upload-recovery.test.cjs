'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {reconcile}=require('../../web/static/upload-recovery.js');
const id='11111111-1111-4111-8111-111111111111',bytes=Buffer.from('independent bounded fixture');
const sha=createHash('sha256').update(bytes).digest('hex');
const file={size:bytes.length,async arrayBuffer(){return Uint8Array.from(bytes).buffer;}};
function fixture(overrides={}){let reads=0;const row={id,size_bytes:file.size,status:'hashed',sha256_hex:sha};
  return {row,options:{id,file,current:()=>true,request:async(path,options)=>{reads++;assert.equal(path,'/user/files/'+id);assert.equal(options.cache,'no-store');return {ok:true,json:async()=>row};},...overrides},reads:()=>reads};}
test('exact owned terminal state needs matching native and independently computed byte digest',async()=>{
  const f=fixture();assert.equal(await reconcile(f.options),'confirmed');assert.equal(f.reads(),1);
  for(const changes of [{id:'22222222-2222-4222-8222-222222222222'},{size_bytes:file.size+1},{sha256_hex:'0'.repeat(64)},{sha256_hex:undefined},{status:'unexpected'}]){
    const next=fixture();Object.assign(next.row,changes);assert.equal(await reconcile(next.options),'unconfirmed');
  }
});
test('empty-file SHA256 and ready state are verified without treating omitted integrity as success',async()=>{
  const f=fixture({file:{size:0,arrayBuffer:async()=>new ArrayBuffer(0)}});Object.assign(f.row,{size_bytes:0,status:'ready',sha256_hex:createHash('sha256').digest('hex')});
  assert.equal(await reconcile(f.options),'confirmed');
});
test('server failed state is distinct from bounded pending/stored and unavailable status',async()=>{
  const failed=fixture();failed.row.status='failed';assert.equal(await reconcile(failed.options),'failed');
  const pending=fixture();pending.row.status='stored';assert.equal(await reconcile(pending.options),'pending');assert.equal(pending.reads(),3);
  for(const request of [async()=>{throw Error('private connection')},async()=>({ok:false,status:503}),async()=>({ok:true,json:async()=>{throw Error('private body')}})]){
    assert.equal(await reconcile(fixture({request}).options),'unconfirmed');
  }
});
test('session switches before fetch, after headers and after JSON cannot recover prior identity',async()=>{
  for(const phase of ['before','headers','body']){
    let current=phase!=='before',reads=0;
    const f=fixture({current:()=>current,request:async()=>{reads++;if(phase==='headers')current=false;return {ok:true,json:async()=>{if(phase==='body')current=false;return f.row;}};}});
    await assert.rejects(reconcile(f.options),{name:'AbortError'});assert.equal(reads,phase==='before'?0:1);
  }
});
test('logout during file digest and unavailable/large buffers never become recovered success',async()=>{
  let current=true;
  const f=fixture({current:()=>current,file:{size:file.size,arrayBuffer:async()=>{current=false;return Uint8Array.from(bytes).buffer;}}});
  await assert.rejects(reconcile(f.options),{name:'AbortError'});
  let allocated=false;const large=fixture({file:{size:100*1024**3,arrayBuffer:async()=>{allocated=true;throw Error('must not allocate');}}});large.row.size_bytes=100*1024**3;
  assert.equal(await reconcile(large.options),'unconfirmed');assert.equal(allocated,false);
});
test('the readback deadline covers a stalled response body, not just response headers',async()=>{
  const started=performance.now();
  const f=fixture({request:async(path,{signal})=>({ok:true,json:()=>new Promise((resolve,reject)=>{
    signal.addEventListener('abort',()=>reject(new DOMException('fixture deadline','AbortError')),{once:true});
  })})});
  assert.equal(await reconcile(f.options),'unconfirmed');
  assert.ok(performance.now()-started>=4900);assert.ok(performance.now()-started<7500);
});
