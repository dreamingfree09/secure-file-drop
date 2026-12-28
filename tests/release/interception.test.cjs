'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),{EventEmitter}=require('node:events');
const {target,interception}=require('./interception.cjs');
const origin='https://fixture.test',id='11111111-1111-4111-8111-111111111111';
class CDP extends EventEmitter{constructor(){super();this.calls=[];}async send(method,args){this.calls.push({method,args});if(this.fail===method)throw Error('private fixture error');}async detach(){}}
test('exact POST target rejects the old wildcard resumable match, foreign IDs and extra query',()=>{
  assert.match(origin+'/uploads/resumable',new RegExp('^'+origin+'/upload.'+'.*$'));
  assert.equal(target(origin+'/uploads/resumable','GET',origin,id),false);
  assert.equal(target(origin+'/upload?id='+id,'POST',origin,id),true);
  for(const [url,method] of [[origin+'/upload?id='+id,'GET'],[origin+'/upload?id='+id+'&extra=1','POST'],['https://foreign.test/upload?id='+id,'POST']])assert.equal(target(url,method,origin,id),false);
});
test('unrelated resumable callbacks drain without delay before disable/detach',async()=>{
  const cdp=new CDP(),hook=await interception(cdp,{origin,identity:Promise.resolve(id),mode:'delayed'});
  cdp.emit('Fetch.requestPaused',{requestId:'fixture',responseStatusCode:200,request:{url:origin+'/uploads/resumable',method:'GET'}});
  const state=await hook.close();assert.equal(state.interception_error,false);assert.equal(state.unrelated_resumable,1);assert.equal(state.upload_responses,0);
  assert.deepEqual(cdp.calls.map(x=>x.method),['Fetch.enable','Fetch.continueResponse','Fetch.disable']);
});
test('continuation errors and duplicate terminal events fail closed without raw diagnostics',async()=>{
  const cdp=new CDP();cdp.fail='Fetch.continueResponse';
  const hook=await interception(cdp,{origin,identity:Promise.resolve(id),mode:'normal'});
  const event={requestId:'fixture',responseStatusCode:200,request:{url:origin+'/upload?id='+id,method:'POST'}};
  cdp.emit('Fetch.requestPaused',event);cdp.emit('Fetch.requestPaused',event);
  const state=await hook.close();assert.equal(state.interception_error,true);assert.ok(state.stages.includes('duplicate_event'));
  assert.equal(cdp.calls.filter(x=>x.method==='Fetch.continueResponse').length,1);assert.doesNotMatch(JSON.stringify(state),/private fixture|11111111|https:/);
});
