// Exercise the live UI against isolated, synthetic requests only.
import assert from 'node:assert/strict';
import {readFile, mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin='http://localhost:4123',api='https://aodikrxcczbogjpsjwjt.supabase.co/functions/v1/api';
const id=n=>'a1111111-0000-4000-8000-'+String(n).padStart(12,'0');
const [admin,oldMaid,nextMaid,target,replacement,assignmentId,attempt,room]=[1,2,3,4,5,6,7,8].map(id);
const date='2026-12-04',member=(profileId,displayName)=>({id:profileId,profileId,displayName,role:'maid',status:'active'});
const maids=[member(oldMaid,'기존 담당'),member(nextMaid,'새 담당')];
const original={assignmentId,cleaningTargetId:target,maidProfileId:oldMaid,maidDisplayName:'기존 담당',roomId:room,roomNumber:'211',serviceDate:date,planningDate:date,cleaningKind:'checkout',roomTypeCode:'standard',feeSnapshot:16000,isCurrent:true,notifiedAt:date+'T02:00:00Z',targetStatus:'in_progress',attemptStatus:'field_completed',targetAssignmentVersion:8};
const candidate={expectedCurrentAssignmentId:assignmentId,expectedAssignmentVersion:8,expectedAttemptId:attempt,expectedExecutionVersion:9};
const receipt={status:'unassigned',assignmentId,attemptId:attempt,cleaningTargetId:target,reassignTargetId:replacement,assignmentVersion:1};
const pending={roomNumber:'211',roomId:room,cleaningKind:'additional',cleaningTargetId:replacement,targetAssignmentVersion:1,roomTypeCode:'standard',serviceDate:date};
const source=await readFile('WIREFRAME/index.html','utf8');
const html=source.replace('\n      void bootApplication();',`window.recallQA={setup(role='admin'){
  LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';LIVE_RUNTIME.authGeneration++;
  LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${api}',supabaseUrl:'https://aodikrxcczbogjpsjwjt.supabase.co',supabasePublishableKey:'sb_publishable_abcdefghijklmnopqrstuvwxyz1234',featureFlags:{optionalCleaningWorkflow:true,assignmentPlanningDate:true}});
  state.remote=initialRemoteState();state.remote.auth.status='authenticated';state.remote.auth.user={role,profileId:role==='admin'?'${admin}':'${oldMaid}',displayName:'QA',mustChangePassword:false};state.remote.auth.session={accessToken:'fixture',expiresAt:Date.now()+3600000};
  for(const key of ['accounts','notifications','rooms','roomTypes']) Object.assign(state.remote[key],{status:'ready',items:key==='accounts'?${JSON.stringify(maids)}:[],lastSuccessAt:new Date().toISOString()});
  state.role=role;state.liveView='cleaning';state.cleaningTab='progress';Object.assign(cleaningState(),{serviceDate:'${date}',status:'ready',assignments:[${JSON.stringify(original)}]});render();
},manage(){openLiveAssignmentManagement('${assignmentId}')},busy(){return cleaningState().busy},uncertain(){return !!uncertainLiveMutation}};`);
const browser=await chromium.launch({headless:true,...(process.env.RMS_QA_BROWSER_EXECUTABLE?{executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE}:{})});
const page=await browser.newPage({viewport:{width:390,height:900},serviceWorkers:'block',timezoneId:'Asia/Seoul'});
page.setDefaultTimeout(6000);
await page.clock.setFixedTime(new Date(date+'T14:00:00+09:00'));
const calls=[],errors=[],unexpected=[];
page.on('pageerror',e=>errors.push(String(e.message)));
page.on('console',message=>{if(['warning','error'].includes(message.type())&&!message.text().includes('Failed to load resource:'))errors.push(message.text());});
let mode='null',stage='initial',failRead=false;
const reply=(r,data,status=200)=>r.fulfill({status,contentType:'application/json',body:JSON.stringify(data)});
const pathRecall='/v1/assignments/'+target+'/force-recall';
await page.route('**/*',async r=>{
  const request=r.request(),url=new URL(request.url()),method=request.method();
  if(url.origin===origin){
    if(url.pathname==='/index.html')return r.fulfill({contentType:'text/html',body:html});
    return r.fulfill({status:204});
  }
  if(!request.url().startsWith(api+'/')){unexpected.push(url.origin);return r.abort();}
  const path=url.pathname.replace('/functions/v1/api',''),body=request.postDataJSON(),key=request.headers()['idempotency-key'];
  calls.push({method,path,body,key});
  if(path===pathRecall){
    if(method==='GET'){
      if(mode==='unavailable')return reply(r,{error:{code:'OFFLINE'}},503);
      return reply(r,{candidate:mode==='null'?null:candidate});
    }
    assert.equal(method,'POST');assert.deepEqual(body,candidate);assert.ok(key);
    if(mode==='conflict'){mode='null';return reply(r,{error:{code:'ASSIGNMENT_FORCE_RECALL_NOT_ALLOWED'}},409);}
    stage='recalled';
    if(mode==='lost'){mode='success';return r.abort();}
    return reply(r,receipt);
  }
  const draft={...original,assignmentId:id(9),cleaningTargetId:replacement,targetAssignmentVersion:2,attemptStatus:null,targetStatus:'draft_assigned',maidProfileId:nextMaid,maidDisplayName:'새 담당',notifiedAt:stage==='notified'?date+'T04:00:00Z':null};
  if(path==='/v1/assignments')return reply(r,{assignments:stage==='initial'?[original]:stage==='recalled'?[]:[draft]});
  if(path==='/v1/assignments/commit-impact'){
    if(failRead)return reply(r,{error:{code:'UPSTREAM_UNAVAILABLE'}},503);
    return reply(r,{impact:{serviceDate:date,impactFingerprint:'fresh',remainingUnassignedTargets:stage==='recalled'?[pending]:[],committableDrafts:stage==='draft'?[{...draft,expectedAvailabilityVersion:3}]:[],blockedDrafts:[]}});
  }
  if(path==='/v1/availability/candidates')return reply(r,{candidates:maids.map(m=>({...m,maidProfileId:m.id,workDate:date}))});
  if(path==='/v1/availability')return reply(r,{availability:[]});
  if(path==='/v1/assignment-change-requests')return reply(r,{requests:[]});
  if(path==='/v1/inspections')return reply(r,{submissions:[]});
  if(path==='/v1/notifications/unread-count')return reply(r,{unreadCount:0});
  if(path==='/v1/checkout-incidents'||path==='/v1/notifications')return reply(r,{items:[],notifications:[],nextCursor:null});
  if(path==='/v1/assignments/drafts'){
    assert.equal(body.cleaningTargetId,replacement);assert.equal(body.expectedAssignmentVersion,1);assert.equal(body.maidProfileId,nextMaid);stage='draft';return reply(r,{assignment:draft});
  }
  if(path==='/v1/assignments/commit'){assert.equal(body.items[0].cleaningTargetId,replacement);stage='notified';return reply(r,{committed:[draft]});}
  unexpected.push(method+' '+path);return reply(r,{error:{code:'UNEXPECTED_FIXTURE'}},404);
});
const button=name=>page.getByRole('button',{name,exact:true}),dialog=page.getByRole('dialog');
const posts=()=>calls.filter(c=>c.path===pathRecall&&c.method==='POST');
const settle=()=>page.waitForFunction(()=>!recallQA.busy());
async function setup(role='admin'){await page.goto(origin+'/index.html');await page.evaluate(role=>recallQA.setup(role),role).catch(e=>{throw Error(e.message+'; '+errors.join(', '));});}
const screenshots=process.env.RMS_QA_EVIDENCE;
try{
  await setup('maid');await page.evaluate(()=>recallQA.manage());assert.equal(calls.length,0);
  await setup();await Promise.all([page.waitForResponse(r=>r.url().endsWith('/force-recall')),button('배정 관리').click()]);assert.equal(await button('강제 회수').count(),0);await page.keyboard.press('Escape');
  mode='unavailable';await button('배정 관리').click();await button('다시 조회').waitFor();mode='success';await button('다시 조회').click();await button('강제 회수').waitFor();
  if(screenshots)await mkdir(screenshots,{recursive:true});
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    const box=await button('강제 회수').boundingBox();assert(box.width>=44&&box.height>=44);
    if(screenshots&&[390,1440].includes(width))await page.screenshot({path:resolve(screenshots,'force-recall-management-'+width+'.png')});
  }
  await page.setViewportSize({width:390,height:900});await button('강제 회수').press('Enter');await dialog.getByText(/보존됩니다/).waitFor();
  if(screenshots)await page.screenshot({path:resolve(screenshots,'force-recall-confirm-390.png')});
  await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});assert.equal(posts().length,0);
  mode='conflict';await button('배정 관리').click();await button('강제 회수').click();await button('강제 회수').click();
  await dialog.getByRole('heading',{name:'211호 배정 관리'}).waitFor();await settle();assert.equal(await button('강제 회수').count(),0);assert.equal(posts().length,1);
  await page.keyboard.press('Escape');
  mode='lost';await button('배정 관리').click();await button('강제 회수').click();await button('강제 회수').click();await button('처리 결과 확인').waitFor();
  await button('처리 결과 확인').click();await button('새 담당 지정').waitFor();await settle();
  assert.equal(posts().length,3);assert.equal(posts()[1].key,posts()[2].key);assert.notEqual(posts()[0].key,posts()[1].key);
  failRead=true;await button('새 담당 지정').click();await page.locator('#toast-region').getByText('배정 목록을 다시 조회해 주세요. 회수는 완료됐습니다.').waitFor();assert.equal(posts().length,3);
  failRead=false;await button('새 담당 지정').click();await page.locator('#cleaning-manual-draft-maid').waitFor();
  assert.deepEqual(await page.locator('#cleaning-manual-draft-maid option').evaluateAll(opts=>opts.map(o=>o.value)),['',nextMaid]);
  await page.locator('#cleaning-manual-draft-maid').selectOption(nextMaid);await button('담당자 저장').click();await settle();assert.equal(stage,'draft');
  await page.locator('[data-action="cleaning-save-notify"]:visible').first().click();await settle();assert.equal(stage,'notified');
  assert.deepEqual(unexpected,[]);assert.deepEqual(errors,[]);
  console.log('PASS admin-only / null / read retry / 4 widths / Escape / submit race / same-key replay / replacement ID+version / partial failure / distinct successor / draft then notify');
}finally{await browser.close();}
