const assert=require('node:assert/strict'),{readFileSync}=require('node:fs');
const clean=row=>row.passed===true&&row.interception_error===false;
function gates(report){
  const normal=report.rounds.filter(row=>row.mode==='normal');
  const delayed=report.rounds.filter(row=>row.mode==='delayed');
  const lost=report.rounds.filter(row=>row.mode==='lost_response');
  const intercepted=row=>clean(row)&&row.interception?.upload_requests===1&&row.interception?.upload_responses===1&&row.interception?.upload_status===200;
  return [
    {name:'fresh_normal_round_trips',passed:normal.length===4&&normal.every(clean)},
    {name:'delayed_upload_response',passed:delayed.length===1&&delayed.every(intercepted)},
    {name:'ambiguous_upload_ui_reconciliation',passed:lost.length===1&&lost.every(row=>intercepted(row)&&row.automatic_readback===true&&!row.ui_false_failure)},
    {name:'actual_bfcache_and_history_security',passed:report.history.length===3&&report.history.every(row=>row.passed)},
    {name:'negative_upload_and_session_isolation',passed:report.negatives.length===7&&report.negatives.every(clean)},
    {name:'interception_callbacks_clean',passed:[...report.rounds,...report.negatives].every(row=>row.interception_error===false)}
  ];
}
function check(report){
  assert.equal(report.schema_version,2);assert.equal(report.rounds.length,6);
  assert.equal(report.collection_failure,undefined);assert.equal(report.history.length,3);assert.equal(report.negatives.length,7);
  assert.deepEqual(report.gates,gates(report));
  return report.gates.filter(g=>!g.passed).map(g=>g.name);
}
if(require.main===module){
  const failed=check(JSON.parse(readFileSync(process.argv[2],'utf8')));
  if(failed.length){console.error('R5-P1 RELEASE NO-GO:',failed.join(', '));process.exitCode=1;}
  else console.log('PASS: bounded R5-P1 release gates; host, off-host recovery and 50/100GiB remain unqualified');
}
module.exports={gates,check};
