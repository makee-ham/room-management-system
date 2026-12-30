// No network. Exercise the shipping gates and receipts with synthetic actors and a fixed KST clock.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../WIREFRAME/index.html',import.meta.url),'utf8');
function extract(name){
  const start=html.indexOf('      function '+name+'(');
  assert(start>0,name);
  const code=html.slice(start);
  return code.slice(0,code.search(/\n      (?:async function |function |const |let |class |document\.|\/\/)/));
}
const user={profileId:'A',role:'maid',status:'active'};
const today='2026-12-31',midnight='2027-01-01T00:00:00+09:00';
let now=Date.parse(midnight)-1;
const ctx={
  state:{remote:{auth:{user}}},liveRoleAllowed:r=>user.role===r,roomTimingSamples:[],
  liveKstIsoDate:()=>today,liveKstDateFromTimestamp:v=>new Date(Date.parse(v)+9*3600000).toISOString().slice(0,10),
  Date:class extends Date{static now(){return now;}},URLSearchParams,ApiRequestError:class extends Error{}
};
vm.runInNewContext(['recallVersion','ownRevision','historyParams','completedNormally','cleaningReceiptCopy','historyPayBody',
  'adjustableSubmission','historyReceipt','expiredMedia','manualPenaltyReceipt','extensionPayload','collectRoomTiming'].map(extract).join('\n'),ctx);
const s={id:'S',status:'approved',submittedBy:'A',performerProfileId:'A',submittedAt:'2026-12-31T00:00:00+09:00',
  inspectionReasonCode:'FINAL_SUBMISSION',completion:{revision:2,canEdit:true,editableUntil:midnight},
  pay:{currentAmount:0,payRevision:0,bonusStatus:'pending'}};
assert.match(ctx.cleaningReceiptCopy({submission:s}),/기본 청소비/);
assert.match(ctx.cleaningReceiptCopy({submission:{...s,status:'submitted'}}),/검수 대기/);
assert(!ctx.completedNormally({...s,completion:null}));
assert(!ctx.completedNormally({...s,inspectionReasonCode:'APPROVED'}));
assert(ctx.ownRevision(s));assert(!ctx.ownRevision({...s,submittedBy:'B'}));
assert(!ctx.ownRevision({...s,completion:null}));
assert(!ctx.ownRevision({...s,submittedAt:'2026-12-30T23:59:59+09:00'}));
user.status='inactive';assert(!ctx.ownRevision(s));user.status='active';
assert(!ctx.expiredMedia({mediaAvailability:'available',expiresAt:midnight}));
now++;assert(!ctx.ownRevision(s));assert(ctx.expiredMedia({mediaAvailability:'available',expiresAt:midnight}));
assert(!ctx.historyPayBody(s,'total','100','test'));
const range={fromDate:'2026-12-01',toDate:today,maidProfileId:'B',roomNumber:'303',roomTypeCode:'standard',cleaningKind:'checkout',query:'QA'};
assert(!ctx.historyParams(today,range,false).has('maidProfileId'));
const params=ctx.historyParams(today,range,true);
assert(!params.has('date')&&!params.has('cursor'));
for(const key in range)assert.equal(params.get(key),range[key]);
for(const fromDate of ['2026-11-30',undefined,'2027-01-01'])assert.throws(()=>ctx.historyParams(today,{...range,fromDate},true));
assert.equal(ctx.historyParams(today,{},false).get('date'),today);
user.role='admin';
const total=ctx.historyPayBody(s,'total','15000','QA');
assert.equal(total.expectedAmount,0);assert.equal(total.expectedPayRevision,0);
for(const value of ['','-1','2147483648','1.2','0'])assert(!ctx.historyPayBody(s,'total',value,'QA'));
assert.equal(ctx.historyPayBody(s,'bomb_bonus','0','QA').amount,0);
assert(!ctx.historyPayBody({...s,pay:{...s.pay,bonusStatus:'declined'}},'bomb_bonus','1','QA'));
const result={submissionId:'S',kind:'total',previousAmount:0,currentAmount:15000,delta:15000,revision:2,payRevision:1,availableWeekStart:'2026-12-28'};
ctx.historyReceipt(total,'S',result);
for(const mismatch of [{revision:1},{payRevision:0},{delta:0},{submissionId:'B'},{availableWeekStart:undefined}])
  assert.throws(()=>ctx.historyReceipt(total,'S',{...result,...mismatch}));
assert.throws(()=>ctx.historyReceipt({expectedRevision:2,changes:{}},'S',{submissionId:'S',revision:3,editableUntil:midnight}));
const penalty={maidProfileId:'A',penaltyScore:0,reason:'QA'},record={...penalty,id:'P',category:'manual_penalty',currentDecision:{penaltyScore:0}};
ctx.manualPenaltyReceipt(penalty,{complaint:record});
assert.throws(()=>ctx.manualPenaltyReceipt(penalty,{complaint:{...record,currentDecision:{}}}));
const r={status:'checked_out',guestName:'omit',checkInAt:'2026-12-29T15:00:00+09:00',guestCount:3,roomId:'R',version:4,reservationType:'standard',checkOutAt:midnight,actualCheckoutAt:midnight};
const future='2027-01-02T11:00:00+09:00',body=ctx.extensionPayload(r,4,future);
assert(!('guestName' in body));assert.equal(body.checkInAt,r.checkInAt);assert.equal(body.expectedVersion,4);
assert(!ctx.extensionPayload(r,3,future));assert(!ctx.extensionPayload(r,4,midnight));assert(!ctx.extensionPayload({...r,status:'cancelled'},4,future));
ctx.collectRoomTiming(null);ctx.collectRoomTiming('unknown;dur=1, rooms_rpc;desc="ignored"');
assert.equal(ctx.roomTimingSamples.length,0);
ctx.collectRoomTiming('rooms_auth;dur=0, rooms_rpc;dur=2.5, api_total;dur=3, private;dur=8');
assert.deepEqual({...ctx.roomTimingSamples[0]},{rooms_auth:0,rooms_rpc:2.5,api_total:3});
console.log('PASS completion, KST midnight, ownership, search ranges, 0 amount/points, stale receipts, extension and timing allowlist');
