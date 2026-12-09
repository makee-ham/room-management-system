#!/usr/bin/env node
// Deterministic admin UI check. Intercept every request and use only synthetic records.
import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const source=await readFile(process.env.RMS_QA_SOURCE||'WIREFRAME/index.html','utf8');
const baseline=!!process.env.RMS_QA_SOURCE;
const origin='http://127.0.0.1:4173', week='2026-12-07';
const profile=i=>'11000000-0000-4000-8000-'+String(i).padStart(12,'0');
const accounts=['active','active','departed','departed','inactive','deactivation_pending','upload_only','departed','departed','departed'].map((status,i)=>({
  id:profile(i),role:'maid',status,displayName:'데모 '+['가','나','다','라','마','바','사','아','자','차'][i]
}));
const work=accounts.map(({id,displayName},i)=>({
  maidProfileId:id,maidDisplayName:displayName,
  days:Array.from({length:7},(_,day)=>({date:new Date(Date.parse(week)+86400000*day).toISOString().slice(0,10),
    availableSubmitted:day===0&&[0,2].includes(i),assignmentNotified:day===1&&i===2,fieldCompleted:day===2&&i===3}))
}));
const payroll=accounts.map(({id},i)=>({
  maidProfileId:id,weekStart:week,cycleId:null,status:'open',version:0,itemCount:0,payableAmount:0,adjustmentAmount:0,carryInAmount:0,
  lateEarningAmount:0,totalAmount:0,expectedAmount:0,pendingAmount:0,
  ...({3:{itemCount:1,totalAmount:15000,expectedAmount:15000,payableAmount:15000},7:{adjustmentCount:2},8:{carryInAmount:-3000,payableAmount:-3000}}[i])
}));
const hook=`
  LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
  LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'https://aodikrxcczbogjpsjwjt.supabase.co/functions/v1/api',supabaseUrl:'https://aodikrxcczbogjpsjwjt.supabase.co',supabasePublishableKey:'sb_publishable_abcdefghijklmnopqrstuvwxyz1234',featureFlags:{manualPayrollAdditions:true}});
  state.remote=initialRemoteState();state.role='admin';state.liveView='maids';state.adminMaidTab='workforce';state.detail=null;
  state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId:'${profile(25)}',displayName:'데모 관리자',role:'admin',mustChangePassword:false},session:{accessToken:'fixture',expiresAt:Date.now()+3600000}};
  const ready={status:'ready',lastSuccessAt:new Date().toISOString(),weekStart:'${week}'};
  const roster=${JSON.stringify(accounts)};
  Object.assign(state.remote.accounts,ready,{items:roster});
  Object.assign(state.remote.availability,ready,{weekChoice:'current',
    items:roster.filter((_,i)=>i!==1).map(row=>({maidProfileId:row.id,current:true,days:[{workDate:'${week}',available:true}]})),
    changeRequests:[{id:'old',maidProfileId:roster[2].id,status:'pending',requestedAvailableDates:['2026-12-09'],requestedAt:'2026-12-08T10:00:00Z',reasonCode:'PERSONAL_SCHEDULE',sourceVersion:1}]});
  Object.assign(state.remote.workHistory,ready,{items:${JSON.stringify(work)},summary:{availabilityMaidCount:2,notifiedMaidCount:1,fieldCompletedMaidCount:1}});
  state.remote.payroll.weekStart='${week}';
  Object.assign(state.remote.notifications,ready,{items:[]});
  syncAuthState(state);render();
  window.rosterQA={
    weekAfter:()=>{state.remote.workHistory.items.forEach(i=>i.days.forEach(d=>d.fieldCompleted=false));render();},
    noActive:()=>{roster.forEach(a=>a.status='departed');state.adminMaidTab='workforce';render();},
    self:()=>{state.role='maid';return visiblePayrollCycles({items:[state.remote.payroll.items[2]]}).length}
  };`;
const browser=await chromium.launch({executablePath:process.env.RMS_CHROMIUM_PATH||undefined,args:['--disable-gpu']});
const output=process.env.RMS_QA_SCREENSHOTS;
if(output)await mkdir(output,{recursive:true});
try{
 for(const width of [360,390,768,1440]){
  const page=await browser.newPage({viewport:{width,height:930},locale:'ko-KR',serviceWorkers:'block',reducedMotion:'reduce'});
  const errors=[];
  page.setDefaultTimeout(3500);
  page.on('pageerror',e=>errors.push(e.stack));
  page.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text());});
  await page.clock.setFixedTime(new Date('2026-12-09T09:00:00+09:00'));
  await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin===origin&&url.pathname==='/index.html')return route.fulfill({contentType:'text/html',body:source.replace('      void bootApplication();',()=>hook)});
    if(url.origin===origin)return route.fulfill({status:204,body:''});
    if(route.request().method()==='GET'&&url.pathname.endsWith('/notifications/unread-count'))return route.fulfill({json:{unreadCount:0}});
    if(route.request().method()==='GET'&&url.pathname.endsWith('/v1/payroll'))return route.fulfill({json:{payroll,nextCursor:null}});
    if(route.request().method()==='GET'&&url.pathname.endsWith('/remittance-markers'))return route.fulfill({json:{weekStart:week,markers:accounts.map((a,i)=>({
      maidProfileId:a.id,weekStart:week,version:1,marked:i===9,basisFingerprint:'a'.repeat(64),canSet:false,canClear:false,canReconfirm:false,needsReconfirmation:false
    }))}});
    errors.push(route.request().method()+' '+url.pathname);return route.abort();
  });
  const audit=async name=>{
    assert(await page.title());assert(page.url().startsWith(origin));
    assert(await page.getByRole('main').isVisible());assert.equal(await page.locator('vite-error-overlay,nextjs-portal').count(),0);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' overflow '+width);
    assert.deepEqual(errors,[]);
    if(output&&[390,1440].includes(width))await page.screenshot({path:output+'/maid-'+name+'-'+width+'.png'});
  };
  const rowNames=()=>page.getByRole('rowheader').allTextContents();
  const tab=name=>page.getByRole('tab',{name,exact:true});
  const names=(...indices)=>indices.map(i=>accounts[i].displayName);
  await page.goto(origin+'/index.html?view=maids');
  if(errors.length)throw Error(JSON.stringify(errors));
  await page.getByRole('heading',{name:'이번 주 메이드 근무표'}).waitFor();
  assert.equal((await rowNames()).length,baseline?10:2);
  await audit('roster');
  if(baseline){await page.close();continue;}
  assert.deepEqual(await rowNames(),names(0,1));
  assert.equal(await page.locator('[data-live-maid-card]').count(),2);
  assert.equal(await page.getByText('1/2명 제출',{exact:true}).count(),1);
  assert.equal(await page.locator('.availability-request-row').count(),0);
  await tab('근무 기록').press('Enter');
  await page.locator('.work-history-person').first().waitFor();
  assert.deepEqual(await page.locator('.work-history-person h3').allTextContents(),names(0,1,3));
  assert.deepEqual(await page.locator('.work-history-summary strong').allTextContents(),['1명','0명','1명']);
  assert.deepEqual(await page.locator('#work-history-maid option').allTextContents(),['전체 메이드',...names(0,1,3)]);
  await audit('history');
  await page.selectOption('#work-history-maid',profile(3));
  assert.deepEqual(await page.locator('.work-history-person h3').allTextContents(),names(3));
  await page.evaluate(()=>window.rosterQA.weekAfter());
  assert.equal(await page.locator('#work-history-maid').inputValue(),'all');
  assert.deepEqual(await page.locator('.work-history-person h3').allTextContents(),names(0,1));
  await tab('주급 정산').click();
  await page.locator('.payroll-summary-row').filter({hasText:'데모 차'}).waitFor().catch(async e=>{console.log(errors,(await page.getByRole('main').innerText()).slice(0,500));throw e});
  assert.deepEqual(await page.locator('.payroll-summary-row h3').allTextContents(),names(0,1,3,7,8,9));
  assert.match(await page.locator('.pay-hero').innerText(),/15,000/);
  await audit('payroll');
  const add=page.getByRole('button',{name:'급여 추가',exact:true});
  await add.press('Enter');await page.getByRole('dialog').waitFor();
  assert.deepEqual(await page.locator('#pay-add-maid option').allTextContents(),['메이드 선택',...names(0,1)]);
  await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'hidden'});
  await page.waitForFunction(()=>document.activeElement?.dataset.action==='live-payroll-addition-open');
  await add.click();await page.getByRole('dialog').waitFor();await page.goBack();
  await page.getByRole('dialog').waitFor({state:'hidden'});
  await page.evaluate(()=>window.rosterQA.noActive());
  assert.deepEqual(await rowNames(),[]);assert.equal(await page.getByText('0/0명 제출',{exact:true}).count(),1);
  assert.equal(await page.evaluate(()=>window.rosterQA.self()),1);
  assert.deepEqual(errors,[]);await page.close();console.log(width,'PASS');
 }
}finally{await browser.close();}
