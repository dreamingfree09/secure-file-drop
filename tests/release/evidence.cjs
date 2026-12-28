'use strict';
const paths=new Set(['/login','/me','/config','/files','/upload','/links','/user/files','/quota','/logout','/admin/registration-invitations','/registration-invitations/redeem']);
function evidence(origin){
  const events=[];const start=performance.now();
  return {
    record(raw,status){try{const url=new URL(raw);const path=/^\/user\/files\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(url.pathname)?'/user/files/:id':url.pathname;
      if(url.origin!==origin||(!paths.has(path)&&path!=='/user/files/:id')||!Number.isInteger(status)||status<100||status>599)return;
      events.push({path,status,elapsed_ms:Math.round(performance.now()-start)});if(events.length>96)events.shift();}catch{}},
    snapshot(){return events.map(row=>({...row}));},
  };
}
module.exports={evidence};
