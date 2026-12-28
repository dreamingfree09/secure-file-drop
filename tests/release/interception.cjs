'use strict';
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
function target(raw, method, origin, id, kind='upload') {
  try {
    const url=new URL(raw);
    if(url.origin!==origin||!uuid.test(id))return false;
    return kind==='upload' ? method==='POST'&&url.pathname==='/upload'&&url.searchParams.get('id')===id&&
      [...url.searchParams.keys()].length===1 : method==='GET'&&url.pathname==='/user/files/'+id&&!url.search;
  }catch{return false;}
}
async function interception(cdp,{origin,identity,mode,readbackFault}) {
  const state={interception_error:false,upload_requests:0,upload_responses:0,readbacks:0,unrelated_resumable:0,stages:[]};
  const pending=new Set(),terminal=new Set();let closing=false,release;
  let notify;const readbackPaused=new Promise(resolve=>notify=resolve);
  function error(stage){state.interception_error=true;if(state.stages.length<16)state.stages.push(stage);}
  async function handle(event){
    const response=event.responseStatusCode!==undefined;
    const key=event.requestId+(response?':response':':request');
    if(terminal.has(key)){error('duplicate_event');return;}
    terminal.add(key);
    let method=response?'Fetch.continueResponse':'Fetch.continueRequest',args={requestId:event.requestId},stage='continue_unrelated';
    try {
      const url=new URL(event.request.url);
      if(url.pathname==='/uploads/resumable')state.unrelated_resumable++;
      if(!closing&&url.origin===origin&&
          (url.pathname==='/upload'||url.pathname.startsWith('/user/files/'))){
        const id=await identity;
        if(target(event.request.url,event.request.method,origin,id)){
          if(response){
            state.upload_responses++;state.upload_status=event.responseStatusCode;
            if(state.upload_responses!==1)error('duplicate_upload_response');
            if(event.responseStatusCode===200&&mode==='delayed'){stage='delay';await new Promise(r=>setTimeout(r,1500));}
            if(event.responseStatusCode===200&&mode==='lost_response'){
              method='Fetch.failRequest';args.errorReason='ConnectionClosed';stage='lose_response';
            }
          }else{
            state.upload_requests++;
            if(state.upload_requests!==1)error('duplicate_upload_request');
            if(mode==='failed_body'){args.postData=Buffer.from('invalid multipart fixture').toString('base64');stage='corrupt_owned_body';}
            if(mode==='uncommitted'){method='Fetch.failRequest';args.errorReason='ConnectionClosed';stage='stop_before_upload';}
          }
        }else if(target(event.request.url,event.request.method,origin,id,'readback')){
          if(!response){
            state.readbacks++;
            if(readbackFault==='unavailable'){method='Fetch.failRequest';args.errorReason='ConnectionClosed';stage='unavailable_readback';}
            if(readbackFault==='503'){method='Fetch.fulfillRequest';args.responseCode=503;args.body='';stage='injected_readback_503';}
          }else if(readbackFault==='hold'&&!state.held_readback&&event.responseStatusCode===200){
            state.held_readback=true;
            stage='hold_readback';notify();
            const cancelled=await new Promise(resolve=>release=resolve);
            // The page aborts this owned fetch on session reset. Do not issue a
            // late CDP continuation against an already cancelled identity.
            if(cancelled){state.owner_cancelled=true;return;}
          }
        }
      }
      stage=stage==='delay'?'continue_delayed':stage;
      await cdp.send(method,args);
    }catch{error(stage);}
  }
  const listener=event=>{const task=handle(event);pending.add(task);task.finally(()=>pending.delete(task));};
  cdp.on('Fetch.requestPaused',listener);
  // CDP '?' is a wildcard: the old '/upload?*' also selected GET
  // /uploads/resumable. Every event now passes exact method/path/owned-ID checks.
  await cdp.send('Fetch.enable',{patterns:[
    {urlPattern:origin+'/upload*',requestStage:'Request'},
    {urlPattern:origin+'/upload*',requestStage:'Response'},
    {urlPattern:origin+'/user/files/*',requestStage:'Request'},
    {urlPattern:origin+'/user/files/*',requestStage:'Response'}
  ]});
  return {state,readbackPaused,releaseReadback(cancelled=false){release?.(cancelled);},
    async close(){
      closing=true;
      while(pending.size)await Promise.all([...pending]);
      try{await cdp.send('Fetch.disable');}catch{error('disable');}
      while(pending.size)await Promise.all([...pending]);
      cdp.off('Fetch.requestPaused',listener);
      try{await cdp.detach();}catch{error('detach');}
      return {...state,stages:[...state.stages]};
    }
  };
}
module.exports={target,interception};
