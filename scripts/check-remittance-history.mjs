#!/usr/bin/env node
// This fixture intercepts all traffic. No transfers or payroll mutations are allowed.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const source = await readFile('WIREFRAME/index.html','utf8');
const origin = 'http://127.0.0.1:4195', week = '2026-12-07', cursor = 'opaque+page/2=';
const id = n => '84000000-0000-4000-8000-' + String(n).padStart(12, '0');
const cycle = { maidProfileId:id(1), weekStart:week, status:'open', totalAmount:16000, itemCount:1, payableAmount:16000 };
const entry = (version,eventType='marked') => ({
  revisionId:id(20+version),version,eventType,marked:eventType!=='cleared',actorProfileId:id(3),occurredAt:'2026-12-14T03:00:00Z',
  basis:{accrualAmount:16000,totalAmount:16000,payableAmount:16000,adjustmentAmount:0,carryInAmount:0,carryOutAmount:0,lateEarningAmount:0,lockedAmount:0}
});
const setup = `window.qa={
  setup(role='admin',foreign=false){
    LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';LIVE_RUNTIME.authGeneration++;
    LIVE_RUNTIME.config={apiBaseUrl:'${origin}/qa-api',featureFlags:{}};
    state.remote=initialRemoteState();state.role=role;state.liveView=role==='admin'?'maids':'pay';state.adminMaidTab='pay';state.detail=null;
    state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId:role==='admin'?'${id(3)}':foreign?'${id(2)}':'${id(1)}',role,displayName:'합성 계정',mustChangePassword:false},session:{accessToken:'fixture',expiresAt:Date.now()+3600000}};
    for(const key of ['accounts','availability','payroll','rooms','complaints','notifications'])Object.assign(state.remote[key],{status:'ready',lastSuccessAt:new Date().toISOString()});
    const cycle=${JSON.stringify(cycle)};
    state.remote.accounts.items=[{profileId:cycle.maidProfileId,role:'maid',displayName:'합성 메이드'}];
    const work={earnings:[{earningId:'${id(7)}',cleaningKind:'checkout',roomNumber:'101',roomTypeName:'스탠다드',entryDate:cycle.weekStart,baseAmount:16000,bombRoomBonus:0,totalAmount:16000}],workflow:[]};
    Object.assign(state.remote.payroll,{items:[cycle],weekStart:cycle.weekStart,detail:{cycle,entries:{},work},markers:new Map([[cycle.maidProfileId,{value:{marked:true,version:4,canClear:true}}]])});
    syncAuthState(state);render();writePageHistory(historyRouteSnapshot(),'replace');
  },
  change(kind){
    const s=state.remote.payroll;
    if(kind==='session')LIVE_RUNTIME.authGeneration++;
    if(kind==='role'){state.role='maid';state.remote.auth.user.role='maid';}
    if(kind==='person')s.detail.cycle.maidProfileId='${id(2)}';
    if(kind==='week')s.weekStart=s.detail.cycle.weekStart='2026-11-30';
    if(kind==='marker')s.markers.get('${id(1)}').value.version++;
    render();
  }
};`;
const browser=await chromium.launch({headless:true,...(process.env.RMS_QA_CHROMIUM_EXECUTABLE?{executablePath:process.env.RMS_QA_CHROMIUM_EXECUTABLE}:{})});
const page=await browser.newPage({locale:'ko-KR',serviceWorkers:'block',reducedMotion:'reduce'});
page.setDefaultTimeout(5000);
await page.clock.setFixedTime(new Date('2026-12-15T00:00:00Z'));
const requests=[],errors=[];
let mode,hold;
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(['warning','error'].includes(m.type())&&!m.text().startsWith('Failed to load resource:'))errors.push(m.text());});
await page.route('**/*',async route=>{
  const req=route.request(),url=new URL(req.url());
  assert.equal(url.origin,origin);assert.equal(req.method(),'GET');
  if(url.pathname==='/index.html')return route.fulfill({contentType:'text/html',body:source.replace('      void bootApplication();',setup)});
  if(!url.pathname.startsWith('/qa-api/'))return route.fulfill({status:204});
  assert.equal(url.pathname,'/qa-api/v1/payroll/remittance-marker/history');
  const args=Object.fromEntries(url.searchParams);
  assert.deepEqual(args,{maidProfileId:id(1),weekStart:week,limit:'20',...(args.cursor?{cursor}:{})});
  requests.push(args);
  const result={maidProfileId:id(1),weekStart:week,entries:args.cursor?[entry(3,'reconfirmed')]:[entry(1),entry(2,'cleared')],nextCursor:args.cursor?null:cursor};
  if(mode==='error')return route.fulfill({status:503,json:{error:{code:'UNAVAILABLE'}}});
  if(mode==='empty')Object.assign(result,{entries:[],nextCursor:null});
  if(mode==='foreign')result.maidProfileId=id(9);
  if(mode==='wrong-week')result.weekStart='2026-11-30';
  if(mode==='reversed')result.entries.reverse();
  if(mode==='loop')result.nextCursor=cursor;
  if(hold){const gate=hold;hold=null;gate.start();await gate.wait;}
  return route.fulfill({json:result});
});
const root=page.locator('#remittance-history'),toggle=root.locator('[data-step="toggle"]'),rows=root.locator('li'),more=root.locator('[data-step="next"]');
const reset=async(role='admin',foreign=false)=>{mode='';requests.length=0;await page.evaluate(([role,foreign])=>qa.setup(role,foreign),[role,foreign]);};
function pause(){
  let release,start;
  const started=new Promise(resolve=>{start=resolve;});
  hold={start,wait:new Promise(resolve=>{release=resolve;})};
  return {started,release};
}
try{
  await page.goto(origin+'/index.html');
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});await reset();
    const ledger=await page.locator('.pay-ledger-row').innerText(),marker=page.getByRole('switch');
    assert.equal(requests.length,0);assert.equal(await marker.getAttribute('aria-checked'),'true');
    await toggle.focus();await page.keyboard.press('Enter');await more.waitFor();
    assert.equal(requests.length,1);assert.equal(await rows.count(),2);
    assert.match(await root.innerText(),/송금 완료 표시/);assert.match(await root.innerText(),/송금 표시 해제/);
    assert.ok(await marker.isEnabled());
    await more.click();await rows.nth(2).waitFor();assert.match(await root.innerText(),/금액 재확인/);
    assert.equal(requests.length,2);assert.equal(await more.count(),0);
    if(process.env.RMS_QA_EVIDENCE&&[390,1440].includes(width))await root.locator('..').screenshot({path:process.env.RMS_QA_EVIDENCE+'/remittance-history-'+width+'.png'});
    assert.equal(await page.locator('.pay-ledger-row').innerText(),ledger);assert.equal(await marker.getAttribute('aria-checked'),'true');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.ok(!await page.evaluate(secret=>JSON.stringify([location.href,history.state,localStorage,sessionStorage,document.body.innerHTML]).includes(secret),cursor));
    await toggle.click();assert.equal(await rows.count(),0);
  }
  await reset('maid',true);assert.equal(await toggle.count(),0);assert.equal(requests.length,0);
  await reset('maid');assert.equal(await page.getByRole('switch').count(),0);
  mode='empty';await toggle.click();await root.getByText(/이 주에는 송금 표시 이력이 없습니다/).waitFor();
  for(const invalid of ['error','foreign','wrong-week','reversed']){
    await reset();mode=invalid;await toggle.click();await root.getByRole('alert').waitFor();
    assert.equal(await rows.count(),0);mode='';await more.click();await rows.first().waitFor();assert.equal(requests.length,2);
  }
  await reset();await toggle.click();await more.waitFor();mode='error';await more.click();await root.getByRole('alert').waitFor();
  assert.equal(await rows.count(),2);mode='loop';await more.click();await root.locator('[data-step="restart"]').waitFor();
  assert.equal(await rows.count(),2);mode='';await root.locator('[data-step="restart"]').click();await more.waitFor();
  assert.ok(!requests.at(-1).cursor);
  for(const changed of ['session','role','person','week','marker','reopen']){
    await reset();const gate=pause();await toggle.click();await gate.started;
    await root.getByRole('status').waitFor();
    if(changed==='reopen'){
      await toggle.click();mode='empty';await toggle.click();await root.getByText(/이 주에는 송금 표시 이력이 없습니다/).waitFor();
    }else await page.evaluate(key=>qa.change(key),changed);
    gate.release();await page.waitForLoadState('networkidle');assert.equal(await rows.count(),0,changed);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: lazy remittance history, roles, 4 widths, keyboard, cursor, empty, errors, retries, reversed and stale responses. No mutations.');
}finally{await browser.close();}
