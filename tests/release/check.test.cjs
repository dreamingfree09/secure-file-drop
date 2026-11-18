const {test}=require('node:test'),assert=require('node:assert/strict'),{gates,check}=require('./check.cjs');
test('a delayed interception warning cannot pass through reported true gates',()=>{
  const positive=mode=>({mode,passed:true,interception_error:false,automatic_readback:true,ui_false_failure:false,interception:{upload_requests:1,upload_responses:1,upload_status:200}});
  const report={schema_version:2,rounds:['normal','normal','normal','normal','delayed','lost_response'].map(positive),
    history:[{passed:true},{passed:true},{passed:true}],negatives:Array.from({length:7},()=>positive('negative'))};
  report.gates=gates(report);assert.deepEqual(check(report),[]);
  report.rounds[4].interception_error=true;
  assert.throws(()=>check(report));report.gates=gates(report);
  assert.ok(check(report).includes('delayed_upload_response'));assert.ok(check(report).includes('interception_callbacks_clean'));
});
