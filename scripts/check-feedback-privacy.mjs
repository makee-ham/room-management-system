// Synthetic responses only. Exercise the production readers without a login or network.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const html=readFileSync(new URL('../WIREFRAME/index.html',import.meta.url),'utf8');
const functions=['feedbackForViewer','loadLiveComplaints','openLiveComplaintDetail','livePageItems','loadLivePayrollEntries','runLiveComplaintMutation'];
const ctx={
  location:{origin:'https://qa.invalid'},URL,URLSearchParams,ApiRequestError:class extends Error{},
  LIVE_RUNTIME:{authGeneration:1},liveHistoryRestoreSequence:0,liveComplaintRange:()=>({from:'a',to:'b'}),
  render(){},requestAnimationFrame(){},toast(){},apiErrorCopy:()=>'',rawCloseModal(){},
  state:{remote:{auth:{user:{role:'maid',profileId:'A'}},complaints:{}},liveView:'more'}
};
ctx.liveRoleAllowed=(...roles)=>roles.includes(ctx.state.remote.auth.user.role);
vm.runInNewContext(functions.map(name=>{
  const start=html.search(new RegExp('      (?:async )?function '+name+'\\('));
  assert(start>=0,name);
  const body=html.slice(start);
  return body.slice(0,body.indexOf('\n      }')+8);
}).join('\n'),ctx);
const decision={complaintId:'C',penaltyScore:0},item={id:'C',maidProfileId:'A',reason:'QA',currentDecision:decision};
const response=data=>({data}),remote=ctx.state.remote,cycle={weekStart:'2026-12-28',maidProfileId:'A'};
const fixture=async path=>{
  if(path.startsWith('/v1/payroll/entries')){
    const kind=new URL(path,ctx.location.origin).searchParams.get('kind');
    return response({kind,entries:kind==='adjustments'?[{amount:100,reason:'private'}]:[],nextCursor:null});
  }
  if(path.includes('/history'))return response({events:[{decision}],nextCursor:null});
  if(path.includes('complaints?'))return response({complaints:[item],nextCursor:null});
  return response({complaint:item});
};
ctx.apiRequest=fixture;
for(const role of ['admin','maid']){
  remote.auth.user.role=role;
  await ctx.loadLiveComplaints();
  await ctx.openLiveComplaintDetail('C');
  const {detail,items,history}=remote.complaints;
  assert.equal(detail.item.reason,'QA');
  for(const d of [items[0].currentDecision,detail.item.currentDecision,history[0].decision]){
    assert.equal(Object.hasOwn(d,'penaltyScore'),role==='admin');
    if(role==='admin')assert.equal(d.penaltyScore,0);
  }
  const {adjustments}=await ctx.loadLivePayrollEntries(cycle);
  assert.equal(adjustments[0].amount,100);
  assert.equal(Object.hasOwn(adjustments[0],'reason'),role==='admin');
}
ctx.apiRequest=async()=>response({complaints:[{...item,maidProfileId:'B'}]});
await ctx.loadLiveComplaints();
assert.equal(remote.complaints.status,'error');
assert.equal(remote.complaints.items.length,0);
ctx.apiRequest=async()=>response({});
await ctx.loadLiveComplaints();
assert.equal(remote.complaints.status,'error');
ctx.apiRequest=fixture;
await ctx.loadLiveComplaints();
await ctx.openLiveComplaintDetail('different');
assert.equal(remote.complaints.detail,null);
let release,calls=0;
ctx.apiRequest=async()=>{calls++;return new Promise(resolve=>{release=resolve;});};
const first=ctx.openLiveComplaintDetail('C');
ctx.liveHistoryRestoreSequence++;
await ctx.openLiveComplaintDetail('C');
assert.equal(calls,1);
ctx.apiRequest=fixture;
release(response({complaint:item}));
await first;
assert.equal(remote.complaints.detail.item.id,'C');
remote.complaints={detail:null};
ctx.apiRequest=async()=>{calls++;return new Promise(resolve=>{release=resolve;});};
const pending=ctx.openLiveComplaintDetail('C');
ctx.LIVE_RUNTIME.authGeneration++;
remote.auth.user.profileId='B';
remote.complaints={detail:null};
release(response({complaint:item}));
await pending;
assert.equal(calls,2);
assert.equal(remote.complaints.detail,null);
ctx.mutationApiRequest=ctx.apiRequest;
const save=ctx.runLiveComplaintMutation({path:'mock',body:{}});
ctx.LIVE_RUNTIME.authGeneration++;
release(response({complaint:item}));
await save;
assert.equal(calls,3);
console.log('[ok] feedback identity, score 0, payroll privacy, invalid responses and account change');
