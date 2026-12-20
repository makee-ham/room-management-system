#!/usr/bin/env node
// All pages and API responses are synthetic. No connection to a deployed app.
import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin='http://127.0.0.1:4174',path='/qa-api/v1/developer/reset/preview',evidence=process.env.RMS_QA_EVIDENCE;
const source=await readFile('WIREFRAME/index.html','utf8');
const setup=`window.qa={
  setup(role){
    LIVE_RUNTIME.authGeneration++;LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
    LIVE_RUNTIME.config={apiBaseUrl:'${origin}/qa-api',featureFlags:{}};
    state.remote=initialRemoteState();state.role=role;state.liveView=role==='developer'?'overview':'more';state.detail=null;rawCloseModal();
    state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId:'test-'+role,displayName:'합성 계정 · 데모',role,mustChangePassword:false},session:{accessToken:'synthetic-access',expiresAt:Date.now()+3600000}};
    Object.assign(state.remote.developer,{status:'ready',overview:{accounts:{total:2},rooms:{total:1}},lastSuccessAt:new Date().toISOString()});
    syncAuthState(state);render();writePageHistory(historyRouteSnapshot(),'replace');
  },
  probe(){return handleLiveConnectionAction('live-reset-preview',document.body);},
  change(kind){
    if(kind==='role')state.remote.auth.user.role='admin';
    if(kind==='profile')state.remote.auth.user.profileId='another-profile';
    if(kind==='password')state.remote.auth.user.mustChangePassword=true;
    if(kind==='session')LIVE_RUNTIME.authGeneration++;
  }
};`;
const html=source.replace('      void bootApplication();',setup);
const hidden='synthetic-private-marker',snapshot='be'.repeat(32);
const stats={relations:2,observedRows:30,exact:true};
const preview={readOnly:true,executionEnabled:false,diagnosticComplete:false,capturedAt:'2026-12-10T09:15:00Z',snapshotId:snapshot,
  relationCount:11,missingRelations:1,unknownRelations:0,unsupportedRelations:0,truncatedRelations:1,blockers:[hidden],
  candidateImpact:{preserve:stats,mixed:stats,reseed:stats,clear:{relations:2,observedRows:10001,exact:false},review:stats},
  rowImpact:{available:true,diagnosticComplete:true,referencesValid:false,candidateCounts:{preserve:11,roomBaseline:2,resetCandidate:876,templateSource:15,photoHold:7,unresolved:3},
    authAccounts:{observedRows:9,preserve:2,resetCandidate:6,unresolved:1},preservedToRemoved:1,missingTargets:0,partialNulls:0,unresolvedTargets:0,unsupportedForeignKeys:0,blockers:[hidden]},
  operationGates:{lifecycle:'STARTED',maintenance:'OPEN',policyConfigured:true,controlVersion:'991233421',unfinishedAdmissions:6,expiredUnfinishedAdmissions:1,
    unresolvedPasswordChanges:0,preparedPasswordResets:0,coverage:'NOT_INTEGRATED',recentReauthentication:'NOT_EVALUATED',executionEnabled:false,blockers:[hidden]},
  templateEvidence:{available:false,diagnosticComplete:false,executionEnabled:false,templateCount:null,slotCount:null,contentFingerprintsCollected:null,statusCounts:null,referenceCounts:null,
    selectionAlternatives:null,historicallyUnreadable:null,registrationShapeInvalid:null,unsupportedPublicationPaths:null,slotProjectionMismatches:null,missingCreators:null,exhaustedVersions:null,blockers:[hidden]}};
const browser=await chromium.launch({headless:true,...(process.env.RMS_QA_CHROMIUM_EXECUTABLE?{executablePath:process.env.RMS_QA_CHROMIUM_EXECUTABLE}:{})});
const page=await browser.newPage({viewport:{width:390,height:844},locale:'ko-KR',timezoneId:'UTC',serviceWorkers:'block',reducedMotion:'reduce'});
page.setDefaultTimeout(4500);
const requests=[],errors=[],logs=[];
let response={preview},status=200,hold;
page.on('pageerror',error=>errors.push(error.message));
page.on('console',message=>{
  logs.push(message.text());
  if(['warning','error'].includes(message.type())&&!message.text().startsWith('Failed to load resource:'))errors.push(message.text());
});
await page.route('**/*',async route=>{
  const request=route.request(),url=new URL(request.url());
  if(url.origin!==origin){errors.push('external request');return route.abort();}
  if(url.pathname==='/index.html')return route.fulfill({body:html,contentType:'text/html'});
  if(!url.pathname.startsWith('/qa-api/'))return route.fulfill({status:204});
  requests.push([request.method(),url.pathname,url.search,request.postData()]);
  if(url.pathname!==path||request.method()!=='GET'){errors.push('unexpected API');return route.abort();}
  const reply={status,json:status===200?response:{error:{code:'TEST_FAILURE',message:hidden}}};
  if(hold)await hold;
  return route.fulfill(reply);
});
const open=page.locator('#app [data-action="live-reset-preview"]'),dialog=page.getByRole('dialog');
const load=role=>page.evaluate(role=>qa.setup(role),role);
async function privateDataAbsent(){
  const text=await page.evaluate(()=>[...document.body.children].filter(el=>el.tagName!=='SCRIPT').map(el=>el.outerHTML).join('')+JSON.stringify(history.state)+JSON.stringify(localStorage)+JSON.stringify(sessionStorage));
  for(const value of [hidden,snapshot,'991233421','synthetic-access'])assert(!(text+logs.join(' ')).includes(value),'private field exposed');
}
async function widths(capture=false){
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:844});
    assert(await page.evaluate(()=>[document.documentElement,...document.querySelectorAll('.modal,.modal-body')].every(el=>el.scrollWidth<=el.clientWidth+1)),width+'px overflow');
    if(capture&&evidence&&[390,1440].includes(width))await page.screenshot({path:evidence+'/developer-preview-'+width+'.png'});
  }
}
try{
  if(evidence)await mkdir(evidence,{recursive:true});
  await page.goto(origin+'/index.html');
  for(const role of ['maid','admin']){
    await load(role);assert.equal(await open.count(),0);
    await page.evaluate(()=>qa.probe());assert.equal(await dialog.count(),0);
  }
  await load('developer');await page.evaluate(()=>{qa.change('password');return qa.probe();});assert.equal(await dialog.count(),0);
  await load('developer');await widths();assert.deepEqual(requests,[]);
  await open.focus();await page.keyboard.press('Enter');
  await dialog.getByText('최소 10,001행',{exact:false}).waitFor();
  const summary=await dialog.innerText();
  for(const value of ['읽기 전용','18:15','일부 미수집','수집 완료','초기화 후보','876','참조 확인 필요','조회 불가','실행 불가'])assert(summary.includes(value),value);
  assert.equal(await dialog.locator('button:not([data-action="close-modal"])').count(),0);
  assert.equal(await page.evaluate(()=>history.state.modalHtml),undefined);
  await widths(true);
  await dialog.getByText('참조 세부 내역',{exact:true}).click();await dialog.getByText('대상 누락',{exact:true}).waitFor();
  await dialog.getByText('인증 계정 영향',{exact:true}).click();await dialog.getByText('조회 계정',{exact:true}).waitFor();
  await privateDataAbsent();assert.equal(requests.length,1);
  await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
  await page.waitForFunction(()=>document.activeElement?.dataset.action==='live-reset-preview');
  status=403;await open.click();await dialog.getByRole('alert').waitFor();assert.equal(await dialog.locator('[data-action="live-reset-preview"]').count(),0);
  await privateDataAbsent();await page.goBack();await dialog.waitFor({state:'hidden'});
  status=503;await open.click();await dialog.getByRole('alert').waitFor();await privateDataAbsent();
  status=200;response={preview:{...preview,operationGates:null,rowImpact:{...preview.rowImpact,available:false,diagnosticComplete:false,candidateCounts:null,authAccounts:null},templateEvidence:{...preview.templateEvidence,available:true,diagnosticComplete:true,templateCount:24,slotCount:72}}};
  await dialog.getByRole('button',{name:'다시 조회'}).click();await dialog.getByText('운영 조건을 확인할 수 없습니다.').waitFor();
  assert(!(await dialog.innerText()).includes('876'));assert.match(await dialog.innerText(),/사진 항목\s+72/);
  await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
  for(const invalid of [{executionEnabled:true},{readOnly:false},{operationGates:{...preview.operationGates,executionEnabled:true}},{relationCount:hidden}]){
    response={preview:{...preview,...invalid}};await load('developer');await open.click();await dialog.getByRole('alert').waitFor();
    await privateDataAbsent();assert(!(await dialog.innerText()).includes('876'));
  }
  response={preview};
  for(const kind of ['role','session','profile','password','closed']){
    await load('developer');let release;hold=new Promise(resolve=>{release=resolve;});
    const sent=page.waitForRequest(origin+path),done=page.waitForResponse(origin+path);
    await open.click();await sent;await dialog.getByRole('status').waitFor();const count=requests.length;
    await page.evaluate(()=>qa.probe());assert.equal(requests.length,count);
    if(kind==='closed')await page.keyboard.press('Escape');else await page.evaluate(kind=>qa.change(kind),kind);
    release();hold=null;await done;await dialog.waitFor({state:'hidden'});await privateDataAbsent();
    assert.equal(await dialog.count(),0);
  }
  assert.deepEqual(requests,Array.from({length:13},()=>['GET',path,'',null]));
  assert.deepEqual(errors,[]);console.log('PASS developer-only preview: explicit GET, bounded counts, incomplete/denied, retry, role/profile/session changes, history/privacy, 360/390/768/1440.');
}finally{await browser.close();}
