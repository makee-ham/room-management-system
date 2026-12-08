import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';

const {chromium}=createRequire(import.meta.url)('playwright');
const origin='http://127.0.0.1:4192',api='https://aodikrxcczbogjpsjwjt.supabase.co/functions/v1/api';
const deviceId='10000000-0000-4000-8000-000000000006',maid='10000000-0000-4000-8000-000000000001',admin='10000000-0000-4000-8000-000000000002';
const source=await readFile('WIREFRAME/index.html','utf8');
const boot=`window.__pushQA={
  setup(role,profileId){
    LIVE_RUNTIME.authGeneration++;clearLiveAuthSurface();state.remote=initialRemoteState();
    LIVE_RUNTIME.status='ready';LIVE_RUNTIME.mode='live';LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${api}',supabaseUrl:'https://aodikrxcczbogjpsjwjt.supabase.co',supabasePublishableKey:'sb_publishable_abcdefghijklmnopqrstuvwxyz1234',featureFlags:{optionalCleaningWorkflow:true}});
    const actor={profileId,role,displayName:'테스트 계정',status:'active',mustChangePassword:false};
    establishLiveActor(actor,{accessToken:'synthetic-access',refreshToken:'synthetic-refresh',expiresAt:Date.now()+3600000},false);
    state.liveView='more';render();
  },
  installWorker(){let sub=null;
    LIVE_RUNTIME.serviceWorkerRegistration={active:{},pushManager:{getSubscription:async()=>sub,subscribe:async()=>(sub={options:{applicationServerKey:null},toJSON:()=>({endpoint:'https://push.invalid/synthetic-device',keys:{auth:'fixture-only',p256dh:'mock-public'},expirationTime:null}),unsubscribe:async()=>{sub=null;return true;}})}};
  },
  start:()=>registerLivePushSubscription(), status:()=>state.remote.push.status,
  rerender:()=>render(), evidence:()=>({storage:JSON.stringify(localStorage),history:JSON.stringify(history.state)})
};`;
const html=source.replace('      void bootApplication();',boot);
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE});
const context=await browser.newContext({serviceWorkers:'block',viewport:{width:390,height:850}});
await context.addInitScript(()=>{window.fixturePermission='granted';Object.defineProperty(window,'Notification',{configurable:true,value:{get permission(){return window.fixturePermission;},requestPermission:async()=>window.fixturePermission}});});
const page=await context.newPage(),errors=[],requests=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(['warning','error'].includes(m.type())&&!m.text().startsWith('Failed to load resource:')&&!m.text().includes('net::ERR_FAILED'))errors.push(m.text());});
const reply=(r,data,status=200)=>r.fulfill({status,contentType:'application/json',headers:{'cache-control':'no-store'},body:JSON.stringify(data)});
let mode='success',releaseDelayed,notifyDelayed;
const started=new Promise(resolve=>{notifyDelayed=resolve;});
const deferred=new Promise(resolve=>{releaseDelayed=resolve;});
const value=status=>({subscription:{id:deviceId,version:status==='active'?1:2,status,createdAt:new Date().toISOString()}});
await page.route('**/*',async route=>{
  const req=route.request(),url=new URL(req.url());
  if(url.origin===origin){
    if(url.pathname==='/index.html')return route.fulfill({contentType:'text/html',body:html});
    return route.fulfill({status:204});
  }
  assert(req.url().startsWith(api+'/v1/push-subscriptions'),'only the existing registration API may be used');
  const path=url.pathname.replace('/functions/v1/api',''),body=req.postDataJSON(),key=req.headers()['idempotency-key'];
  requests.push({path,body,key});
  if(path.endsWith('/config'))return reply(route,{publicKey:Buffer.alloc(65,4).toString('base64url'),bindingProof:'binding-'+requests.length,proofExpiresAt:new Date(Date.now()+600000).toISOString()});
  if(path.endsWith('/test')){
    assert.equal(path,'/v1/push-subscriptions/'+deviceId+'/test');assert(key);
    assert.equal(body.expectedVersion,1);assert.equal(body.subscription.keys.auth,'fixture-only');
    if(mode==='throttled')return route.fulfill({status:429,headers:{'retry-after':'1','access-control-expose-headers':'Retry-After'},contentType:'application/json',body:JSON.stringify({error:{code:'WEB_PUSH_TEST_RATE_LIMITED'}})});
    if(mode==='stale')return reply(route,{error:{code:'WEB_PUSH_STALE_VERSION'}},409);
    return reply(route,{testPush:{id:deviceId,status:mode,requestedAt:new Date().toISOString()}},202);
  }
  if(path.endsWith('/retire'))return reply(route,value('retired'));
  assert.equal(path,'/v1/push-subscriptions');assert.equal(req.method(),'POST');assert(key);
  if(mode==='lost'){mode='success';return route.abort('failed');}
  if(mode==='retired'){mode='success';return reply(route,value('retired'));}
  if(mode==='denied'){mode='success';return reply(route,{error:{code:'FORBIDDEN'}},403);}
  if(mode==='delayed'){notifyDelayed();await deferred;mode='success';}
  return reply(route,value('active'),201);
});
const panel=page.locator('.setting-card').filter({has:page.getByRole('heading',{name:'브라우저 알림',exact:true})});
const label=()=>panel.locator('.setting-copy p').innerText();
async function waitStatus(status){await page.waitForFunction(expected=>window.__pushQA.status()===expected,status);}
async function signIn(role,id){await page.evaluate(([role,id])=>window.__pushQA.setup(role,id),[role,id]);}
async function connect(){
  await panel.locator('[data-action="notification-permission"]').click();
  await page.locator('[data-action="confirm-notification-permission"]').click();
}
try{
  await page.goto(origin+'/index.html');await page.evaluate(()=>window.__pushQA.installWorker());
  await signIn('maid',maid);
  assert((await label()).includes('권한 허용 · 이 기기 연결 필요'),JSON.stringify({label:await label(),permission:await page.evaluate(()=>typeof Notification==='undefined'?'absent':Notification.permission)}));assert.equal(requests.length,0);
  await page.evaluate(()=>{window.fixturePermission='denied';window.__pushQA.rerender();});assert((await label()).includes('차단됨'));await panel.getByRole('button',{name:'알림 설정 방법'}).click();await page.getByRole('heading',{name:'브라우저에서 알림이 차단됐습니다'}).waitFor();await page.keyboard.press('Escape');assert.equal(requests.length,0);
  await page.evaluate(()=>{window.fixturePermission='granted';window.__pushQA.rerender();});
  mode='lost';await connect();await waitStatus('error');assert((await label()).includes('확인하지 못했습니다'));
  await page.locator('[data-action="confirm-uncertain-live-mutation"]').click();
  await waitStatus('active');assert((await label()).includes('이 기기 알림 연결됨 · 잠금 화면 수신 미확인'));
  const writes=requests.filter(x=>x.path==='/v1/push-subscriptions');assert.equal(writes.length,2);
  assert.equal(writes[0].key,writes[1].key);assert.deepEqual(writes[0].body,writes[1].body);
  assert.equal(requests.filter(x=>x.path.endsWith('/config')).length,1);
  const testButton=panel.locator('[data-action="live-push-test"]');
  for(const [status,copy] of [['queued','서버에서 테스트를 접수'],['processing','서버에서 처리 중'],['provider_accepted','푸시 서비스가 접수'],['outcome_unknown','발송 결과를 확인할 수 없습니다']]){
    mode=status;await testButton.click();await panel.getByRole('status').filter({hasText:copy}).waitFor();
  }
  const tests=requests.filter(x=>x.path.endsWith('/test'));
  assert(tests[0].key===tests[1].key&&tests[1].key===tests[2].key&&tests[2].key!==tests[3].key);
  mode='throttled';await testButton.click();await panel.getByRole('status').filter({hasText:'초 후'}).waitFor();assert(await testButton.isDisabled());
  await page.waitForFunction(()=>!document.querySelector('[data-action="live-push-test"]').disabled);
  mode='stale';await testButton.click();await waitStatus('remembered');assert.equal(await testButton.count(),0);
  mode='success';await connect();await waitStatus('active');
  const evidence=await page.evaluate(()=>window.__pushQA.evidence());
  for(const s of [evidence.storage,evidence.history])for(const raw of ['push.invalid','binding-','fixture-only','mock-public'])assert(!s.includes(raw));
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:850});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const b=panel.getByRole('button',{name:'푸시 해제'});assert((await b.boundingBox()).height>=44);await b.focus();assert(await b.evaluate(el=>el===document.activeElement));
  }
  await page.setViewportSize({width:390,height:850});await panel.scrollIntoViewIfNeeded();
  const output=process.env.RMS_QA_OUTPUT||'WIREFRAME/QA/screenshots';await mkdir(output,{recursive:true});
  await page.screenshot({path:output+'/push-registration-confirmed-390.png'});
  await signIn('maid',maid);await waitStatus('remembered');assert((await label()).includes('현재 기기 연결 확인 필요'));
  const count=requests.length;await page.evaluate(()=>window.__pushQA.rerender());assert.equal(requests.length,count);
  mode='retired';await connect();await waitStatus('error');
  assert(!(await label()).includes('이 기기 알림 연결됨'));
  await connect();await waitStatus('active');
  await panel.getByRole('button',{name:'푸시 해제'}).click();await waitStatus('idle');
  mode='denied';await connect();await waitStatus('error');
  assert((await label()).includes('권한을 확인하지 못했습니다'));assert.equal(await panel.getByRole('button',{name:'등록 다시 확인'}).count(),1);
  mode='delayed';await connect();await started;await signIn('admin',admin);
  const finished=page.waitForResponse(r=>r.url()===api+'/v1/push-subscriptions');
  releaseDelayed();await finished;await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  assert.equal(await page.evaluate(()=>window.__pushQA.status()),'idle');
  assert((await label()).includes('이 기기 연결 필요'));
  await signIn('developer',admin);assert.equal(await panel.count(),0);
  assert.deepEqual(errors,[]);console.log('PASS: permission vs current registration, remembered receipt, unknown OS receipt, safe manual retry, CAS binding, invalid receipt, failed permission, session switch, synthetic test receipts, rate limit, stale registration, responsive settings.');
}finally{await browser.close();}
