// Run with node test-engine.js from this directory.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const M = require('./engine.js');
const c = M.config(fs.readFileSync(path.join(__dirname, 'merlin.ini'), 'utf8'));
assert.equal(M.C(40,6),3838380n);
assert.deepEqual(M.odds(c,'lotto',0),['1','3838380']);
assert.deepEqual(M.odds(c,'powerball',0),['1','53737320']);
assert.deepEqual([8,9,10,11].map(n => M.combinations(Array.from({length:n},(_,i)=>i+1),6).length),[28,84,210,462]);
let t = M.parseLine('06 05 04 03 02 01 | 14 | 06 05 04 03',c);
let s = M.makeStats(c);
M.evaluation(c,M.compile([t]),[6,5,4,3,2,1,7],14,s,true,true);
assert.equal(s.lotto[0],1);
assert.equal(s.powerball[0],1);
assert.equal(s.strike[0],1);
let u = M.makeStats(c);
M.evaluation(c,M.compile([t]),[1,2,3,4,5,6,7],14,u,true,true);
assert.equal(u.lotto[0],1);
assert.equal(u.strike.reduce((a,b)=>a+b),0);
for (let t of ['lotto','powerball','strike']) {
 for(let i=0;i<c.rules[t].length;i++) {
  const [a,b] = M.odds(c,t,i).map(BigInt);
  assert(a>=0n && b>0n && a<=b);
 }
}
console.log('All MERLIN 11 verification tests passed.');
