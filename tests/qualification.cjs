const assert = require("node:assert/strict");
const Lab = require("../src/lab.js");
let rows = [], training = [];
for (const k of [3, 5]) for (const count of [0, 1, 2, 3]) {
  const r = Lab.experiment({k, count, seed:123, trials:500, pattern:"random", mask:0});
  const exact = r.rows.filter(x => x.embeddedExact && x.externalExact).length;
  const rejected = r.rows.filter(x => x.embeddedStatus === "rejected" && x.externalStatus === "rejected").length;
  assert(r.model.certificate);
  if (count <= (k-1)/2) assert.equal(exact,500);
  if (count === (k+1)/2) assert.equal(rejected,500);
  const maxDrift = Math.max(...r.rows.map(x=>x.encodingDrift));
  // Observed floating-point equality in this runtime, not a universal arithmetic theorem.
  rows.push({k,count,exact,rejected,maxDrift});
}
for(const domain of ["weight","momentum","counter","mixed"]) for(const seed of [123,2701,2702]){
  const r=Lab.train({seed,steps:50,every:3,domain});
  assert.equal(r.rows.length,50);
  assert(r.certificate);
  assert(r.rows.every(x=>x.canonicalExact && x.exactRecovery));
  training.push({seed,domain,updates:r.rows.length,maxLossDrift:Math.max(...r.rows.map(x=>Math.abs(x.ordinaryLoss-x.protectedLoss)))});
}
console.log(JSON.stringify({faultStudies:rows,training,totalFaultTrials:4000,totalTrainingUpdates:600},null,2));
