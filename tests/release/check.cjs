const assert=require('node:assert/strict'),{readFileSync}=require('node:fs');
const report=JSON.parse(readFileSync(process.argv[2],'utf8'));
assert.equal(report.schema_version,1);assert.equal(report.rounds.length,6);
assert.equal(report.collection_failure,undefined);assert.equal(report.history.length,3);
assert.equal(report.gates.length,4);assert.ok(report.gates.every(g=>typeof g.passed==='boolean'));
const failed=report.gates.filter(g=>!g.passed).map(g=>g.name);
if(failed.length){console.error('R5 RELEASE NO-GO:',failed.join(', '));process.exitCode=1;}
else console.log('PASS: bounded R5 release gates; host, off-host recovery and 50/100GiB remain unqualified');
