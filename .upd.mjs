import fs from 'fs';
const fp='data/firms.json', pp='data/plans.json';
const firmsRaw=fs.readFileSync(fp,'utf8'), plansRaw=fs.readFileSync(pp,'utf8');
const firms=JSON.parse(firmsRaw), plans=JSON.parse(plansRaw);
const nl=firmsRaw.endsWith('\n')?'\n':'';
const f=id=>firms.find(x=>x.id===id);
// MFF
const mff=f('mff');
mff.tags.push(["Dec 3, 2026 (official help center): Pro plan payouts require the buffer to be cleared first (previously up to 60% of profits withdrawable in buffer)",""]);
mff.tags.push(["Dec 3, 2026 (official help center): new Signature plan — payouts anytime on net profit >$0, no consistency rule, $100 min ($5K) / $250 min ($10K, $20K) — not yet in plan table","pos"]);
let n=0;
plans.filter(p=>p.firmId==='mff'&&p.plan==='Pro').forEach(p=>{p.payout="Bi-weekly; $1,000 min; $100K cumulative cap; buffer must be cleared first";n++;});
// FN
const fn=f('fn');
const i=fn.tags.findIndex(t=>t[0].startsWith('Nov 2026 (third-party tracker, unconfirmed): FundedNext Futures minimum withdrawal'));
if(i<0) throw 'fn tag missing';
fn.tags[i][0]=fn.tags[i][0].replace('FundedNext Futures minimum withdrawal raised $100→$500, paid in twice-monthly windows (1st–3rd, 15th–18th); ','')
fn.tags.push(["FundedNext Futures (official help center, updated Dec 2026): $250 minimum reward withdrawal, bank transfer $1,000–$50,000, and a processing fee of up to 3.5% on all withdrawals; Futures Flex challenge pages removed Dec 4",""]);
// E8
f('e8').tags.push(["Dec 4, 2026 (tracker citing E8 FAQ, unconfirmed): Black Friday promo extended to Dec 10, 14:00 UTC","pos"]);
fs.writeFileSync(fp,JSON.stringify(firms,null,2)+nl);
fs.writeFileSync(pp,JSON.stringify(plans,null,2)+(plansRaw.endsWith('\n')?'\n':''));
console.log('mff pro plans updated',n, fn.tags[i][0]);
