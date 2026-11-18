const {test}=require('node:test'),assert=require('node:assert/strict');
const {evidence}=require('./evidence.cjs');
test('release receipts exclude authority, metadata, unknown paths and foreign origins',()=>{
 const trace=evidence('https://fixture.invalid');
 trace.record('https://fixture.invalid/upload?id=PRIVATE&token=SECRET#PASSWORD',200);
 for(const url of ['https://elsewhere.invalid/upload','https://fixture.invalid/download?token=SECRET','https://fixture.invalid/user/files/PRIVATE','bad URL'])trace.record(url,200);
 trace.record('https://fixture.invalid/me','200');trace.record('https://fixture.invalid/me',999);
 const rows=trace.snapshot();assert.equal(rows.length,1);assert.deepEqual(Object.keys(rows[0]).sort(),['elapsed_ms','path','status']);
 assert.equal(rows[0].path,'/upload');assert.doesNotMatch(JSON.stringify(rows),/PRIVATE|SECRET|PASSWORD/);
});
test('release receipts are bounded, monotonic and do not expose mutable state',()=>{
 const trace=evidence('https://fixture.invalid');for(let i=0;i<120;i++)trace.record('https://fixture.invalid/me',200);
 const rows=trace.snapshot();assert.equal(rows.length,96);assert.ok(rows.every((r,i)=>Number.isInteger(r.elapsed_ms)&&r.elapsed_ms>=0&&(!i||r.elapsed_ms>=rows[i-1].elapsed_ms)));
 rows[0].path='SECRET';assert.equal(trace.snapshot()[0].path,'/me');
});
test('owned status diagnostics replace the UUID and strip its query',()=>{
 const trace=evidence('https://fixture.invalid');
 trace.record('https://fixture.invalid/user/files/11111111-1111-4111-8111-111111111111?secret=PRIVATE',200);
 assert.equal(trace.snapshot()[0].path,'/user/files/:id');assert.doesNotMatch(JSON.stringify(trace.snapshot()),/11111111|PRIVATE|secret/);
});
