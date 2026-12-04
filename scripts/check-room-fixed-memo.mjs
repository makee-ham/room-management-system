import assert from 'node:assert/strict';
import {readFile, mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';

const {chromium}=createRequire(import.meta.url)('playwright');
const origin='http://127.0.0.1:4186';
const api='https://aodikrxcczbogjpsjwjt.supabase.co/functions/v1/api';
const adminId='10000000-0000-4000-8000-000000000001',maidId='10000000-0000-4000-8000-000000000002';
const room={id:'10000000-0000-4000-8000-000000000003',roomNumber:'117',roomTypeCode:'premium',roomTypeName:'프리미어 더블',elevatorZone:'A',stateVersion:72,occupied:false,cleaningRequired:true,dataStatus:'verified',reasonCodes:['CLEANING_REQUIRED']};
const task={roomId:room.id,roomNumber:room.roomNumber,assignmentId:'10000000-0000-4000-8000-000000000004',maidProfileId:maidId,revision:4,isCurrent:true,notifiedAt:new Date().toISOString(),instructionMemo:'이번 청소만 수건 2개'};
const source=await readFile(process.env.RMS_QA_HTML||'WIREFRAME/index.html','utf8');
const boot=`window.__roomMemoQA={
  setup(role,room,task,profileId){
    LIVE_RUNTIME.authGeneration++;clearLiveAuthSurface();LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
    LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${api}',supabaseUrl:'https://aodikrxcczbogjpsjwjt.supabase.co',supabasePublishableKey:'sb_publishable_abcdefghijklmnopqrstuvwxyz1234',featureFlags:{optionalCleaningWorkflow:true,assignmentInstructionMemo:true}});
    state.remote=initialRemoteState();state.remote.auth={...state.remote.auth,status:'authenticated',user:{role,profileId,displayName:'검증 계정',mustChangePassword:false},session:{accessToken:'fixture',expiresAt:Date.now()+3600000}};
    state.role=role;state.liveView=role==='maid'?'my':'rooms';state.remote.rooms.status='ready';state.remote.rooms.items=[room];
    const slice=cleaningState();slice.status='ready';slice.maidAssignmentsInitialized=true;slice.assignments=[{...task,planningDate:liveKstIsoDate()}];
    liveRoomDetail=role==='admin'?room:null;syncAuthState(state);render();
  },
  revoke(){cleaningState().assignments=[];render();},
  rerender(){render();},
  refreshAssignments(){cleaningState().assignments=cleaningState().assignments.map(row=>({...row}));render();},
  sessionChange(){endLiveSession();render();}
};`;
const html=source.replace('      void bootApplication();',boot);
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE});
const context=await browser.newContext({serviceWorkers:'block',viewport:{width:390,height:850}});
const page=await context.newPage();
const output=process.env.RMS_QA_OUTPUT||'WIREFRAME/QA/screenshots';
await mkdir(output,{recursive:true});
const errors=[],requests=[],receipts=new Map();
let memo=null,version=0,role='admin',loseResponse=false,forbidden=false,putDelay=0;
page.on('pageerror',error=>errors.push(error.message));
page.on('console',message=>{if(['error','warning'].includes(message.type())&&!message.text().startsWith('Failed to load resource:')&&!message.text().includes('net::ERR_FAILED'))errors.push(message.text());});
const result=()=>({roomId:room.id,memo,version,updatedAt:version?new Date().toISOString():null});
const reply=(route,json,status=200)=>route.fulfill({status,contentType:'application/json',headers:{'cache-control':'no-store'},body:JSON.stringify(json)});
await page.route('**/*',async route=>{
  const req=route.request(),url=new URL(req.url());
  if(url.origin===origin){
    if(url.pathname==='/index.html')return route.fulfill({contentType:'text/html',body:html});
    return route.fulfill({status:204});
  }
  if(!req.url().startsWith(api+'/'))throw Error('Unexpected origin '+url.origin);
  if(url.pathname.endsWith('/attempts/current'))return reply(route,{attempt:null});
  if(!url.pathname.endsWith('/rooms/'+room.id+'/fixed-memo'))throw Error('Unexpected API path '+url.pathname);
  const method=req.method(),key=req.headers()['idempotency-key'],body=req.postDataJSON();
  requests.push({method,body,key,role});
  if(forbidden)return reply(route,{error:{code:'ROOM_FIXED_MEMO_FORBIDDEN'}},403);
  if(method==='GET')return reply(route,{fixedMemo:result()});
  assert.equal(method,'PUT');assert.equal(role,'admin');assert(key);
  if(putDelay)await new Promise(r=>setTimeout(r,putDelay));
  if(receipts.has(key)){
    assert.deepEqual(body,receipts.get(key).body);
    return reply(route,{fixedMemo:receipts.get(key).value});
  }
  if(body.expectedVersion!==version)return reply(route,{error:{code:'STALE_VERSION'}},409);
  memo=body.memo;version++;
  receipts.set(key,{body,value:result()});
  if(loseResponse){loseResponse=false;return route.abort('failed');}
  return reply(route,{fixedMemo:result()});
});
const panel=page.locator('room-fixed-memo'),text=panel.locator('.fixed-memo-text');
const edit=panel.getByRole('button',{name:'수정',exact:true}),field=page.getByLabel('객실 고정 메모',{exact:true});
const save=()=>page.locator('[data-action="room-fixed-memo-save"]').click();
async function setup(as,overrides={}){
  role=as;
  await page.goto(origin+'/index.html');
  await page.evaluate(({role,room,task,profile})=>window.__roomMemoQA.setup(role,room,task,profile),{role,room,task:{...task,...overrides},profile:role==='admin'?adminId:maidId});
}
async function shows(locator,value){await locator.filter({hasText:value}).waitFor();}
try{
  await setup('admin');
  await shows(text,'등록된 고정 메모가 없습니다.');
  assert((await page.title()).includes('CASTLE THE ART'));
  const literal='<img src=x onerror=alert(1)> 매주 화요일 청소';
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:850});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert((await edit.boundingBox()).height>=44);
  }
  await edit.focus();await page.keyboard.press('Enter');await field.fill(literal);await save();
  await shows(text,literal);assert.equal(await panel.locator('img').count(),0);
  assert.deepEqual(requests.find(r=>r.method==='PUT').body,{memo:literal,expectedVersion:0});
  assert(!(await page.evaluate(()=>JSON.stringify(history.state))).includes(literal));
  // A concurrent admin revision remains visible while preserving the operator's draft.
  await edit.click();await field.fill('내 수정안');memo='다른 관리자 수정';version++;
  await save();await shows(page.locator('#room-fixed-memo-status'),'다른 관리자 수정');
  assert.equal(await field.inputValue(),'내 수정안');
  await save();await shows(text,'내 수정안');
  assert.equal(requests.filter(r=>r.method==='PUT').at(-1).body.expectedVersion,2);
  // Discarding a draft with Back does not modify the room.
  await edit.click();await field.fill('저장하지 않을 문구');await page.goBack();
  assert.equal(await field.count(),0);await shows(text,'내 수정안');

  // The write committed, but its response was lost. Reopening retries exactly once with the same key.
  await edit.click();await field.fill('응답 복구');loseResponse=true;await save();
  await page.getByRole('button',{name:'같은 요청 다시 시도'}).waitFor();
  assert(await field.evaluate(el=>el.readOnly));const afterLoss=version;
  await page.getByRole('button',{name:'취소',exact:true}).click();
  await edit.click();await save();await shows(text,'응답 복구');assert.equal(version,afterLoss);
  const retry=requests.filter(r=>r.method==='PUT').slice(-2);assert.equal(retry[0].key,retry[1].key);
  await edit.click();await page.getByRole('button',{name:'비우기',exact:true}).click();
  assert.equal(await field.inputValue(),'');await save();await shows(text,'등록된 고정 메모가 없습니다.');assert.equal(memo,null);

  memo='매주 화요일';version++;
  await setup('admin');await shows(text,'매주 화요일');await page.setViewportSize({width:390,height:850});await panel.scrollIntoViewIfNeeded();
  await page.screenshot({path:output+'/room-fixed-memo-admin-390.png'});
  await setup('maid');
  const readsBeforeOpen=requests.length;
  assert.equal(await panel.count(),0);
  await page.locator('[data-action="cleaning-maid-room-toggle"]').click();
  await shows(text,'매주 화요일');assert((await page.locator('body').innerText()).includes('이번 청소만 수건 2개'));
  assert.equal(await edit.count(),0);assert.equal(requests.slice(readsBeforeOpen).some(r=>r.method==='PUT'),false);
  await panel.scrollIntoViewIfNeeded();await page.screenshot({path:output+'/room-fixed-memo-maid-390.png'});
  const readsWhileOpen=requests.length;await page.evaluate(()=>window.__roomMemoQA.rerender());await shows(text,'매주 화요일');assert.equal(requests.length,readsWhileOpen);
  forbidden=true;await page.evaluate(()=>window.__roomMemoQA.refreshAssignments());await shows(text,'권한이 없습니다.');
  assert(!(await panel.innerText()).includes('매주 화요일'));forbidden=false;
  await panel.getByRole('button',{name:'다시 조회'}).click();await shows(text,'매주 화요일');
  await page.evaluate(()=>window.__roomMemoQA.revoke());assert.equal(await panel.count(),0);
  await setup('maid',{maidProfileId:adminId});
  const otherReads=requests.length;
  const otherToggle=page.locator('[data-action="cleaning-maid-room-toggle"]');
  if(await otherToggle.count())await otherToggle.click();
  assert.equal(requests.slice(otherReads).length,0);
  assert(!(await page.locator('#app').innerText()).includes('매주 화요일'));
  await page.evaluate(()=>window.__roomMemoQA.sessionChange());assert.equal(await panel.count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS: synthetic room memo read/write/clear, literal text, role scope, 403 purge, stale rebase, lost response replay, Back, focus and 4 widths.');
}finally{await browser.close();}
