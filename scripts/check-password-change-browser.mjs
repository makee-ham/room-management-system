// All requests, including the auth session, are provided by in-memory fixtures.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';

const {chromium}=createRequire(import.meta.url)('playwright');
const html=await readFile(new URL('../WIREFRAME/index.html',import.meta.url),'utf8');
const origin='http://127.0.0.1:4231';
const boot='      void bootApplication();';
assert.equal(html.split(boot).length,2);
const setup=`
  LIVE_RUNTIME.authGeneration++;LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
  LIVE_RUNTIME.config={apiBaseUrl:'${origin}/fixture',supabaseUrl:'${origin}',supabasePublishableKey:'fixture',featureFlags:{}};
  state.remote=initialRemoteState();state.role='maid';state.liveView='more';
  const fixtureActor={profileId:'fixture',role:'maid',status:'active',displayName:'테스트 메이드',mustChangePassword:true};
  state.remote.auth={...state.remote.auth,status:'authenticated',user:fixtureActor,session:{
    accessToken:'fixture-only',refreshToken:'fixture-refresh',expiresAt:Date.now()+3600000,user:fixtureActor}};
  render();`;
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_CHROMIUM_EXECUTABLE});
const passwordPath='/fixture/v1/auth/password';
const current='321987',next='987231',replacement='782321';
const action=(page,name)=>page.locator('[data-action="'+name+'"]');
async function fixture(width,errors){
  const context=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'});
  const page=await context.newPage(),writes=[],problems=[],paths=[];
  let signalFirst,releaseFirst;
  const started=new Promise(r=>signalFirst=r),release=new Promise(r=>releaseFirst=r);
  page.setDefaultTimeout(5000);
  page.on('pageerror',error=>problems.push(error.message));
  page.on('console',message=>{
    if(['warning','error'].includes(message.type())&&!message.text().startsWith('Failed to load resource:'))problems.push(message.text());
  });
  await page.route('**/*',async route=>{
    const req=route.request(),url=new URL(req.url()),path=url.pathname;
    if(url.origin!==origin){problems.push('unexpected external request');return route.abort();}
    if(path==='/index.html')return route.fulfill({contentType:'text/html',body:html.replace(boot,setup)});
    if(path===passwordPath){
      writes.push({method:req.method(),key:req.headers()['idempotency-key'],body:req.postData()});
      if(writes.length===1){signalFirst();await release;}
      const error=errors[writes.length-1];
      return error?route.fulfill({status:error.status,json:{error:{code:error.code},requestId:'QA-271'}}):route.fulfill({status:204});
    }
    paths.push(path);
    if(path==='/fixture/v1/auth/me')return route.fulfill({status:401,json:{error:{code:'SESSION_REVOKED'}}});
    if(path==='/auth/v1/token')return route.fulfill({status:401,json:{error:'expired'}});
    if(path==='/auth/v1/logout'||path.endsWith('.webmanifest')||path.endsWith('.png')||path.endsWith('.ico'))return route.fulfill({status:204});
    problems.push('unexpected fixture route '+req.method()+' '+path);return route.abort();
  });
  await page.goto(origin+'/index.html');await page.locator('#live-password-form').waitFor();
  return {context,page,writes,problems,paths,started,releaseFirst};
}
async function submit(page,value=next,doubleClick=false){
  await page.locator('#current-password').fill(current);await page.locator('#new-password').fill(value);
  await page.locator('#confirm-password').fill(value);
  if(doubleClick)await page.locator('#live-password-form button[type="submit"]').dblclick();
  else await page.locator('#confirm-password').press('Enter');
}
async function confirmedLogin(f){
  await f.page.locator('#login-id').waitFor();
  await f.page.getByText('비밀번호는 변경됐습니다. 새 비밀번호로 다시 로그인해 주세요.',{exact:true}).first().waitFor();
  assert.deepEqual(f.paths.filter(p=>p==='/fixture/v1/auth/me'),['/fixture/v1/auth/me']);
}
async function noPersistedCredentials(page){
  const serialized=await page.evaluate(()=>JSON.stringify([Object.entries(localStorage),Object.entries(sessionStorage),history.state,location.href]));
  for(const value of [current,next,replacement])assert(!serialized.includes(value));
}
try {
  for(const width of [360,390,768,1440]){
    const f=await fixture(width,[{status:409,code:'PASSWORD_CHANGE_IN_PROGRESS'},{status:500,code:'PASSWORD_STATE_UPDATE_FAILED'}]);
    const {page,writes}=f;
    await submit(page,next,true);await f.started;await page.keyboard.press('Enter');
    assert.equal(writes.length,1);assert.equal(await page.locator('#new-password').count(),0);
    f.releaseFirst();const retry=action(page,'retry-live-password-change');await retry.waitFor();
    assert.match(await page.locator('#main-content').innerText(),/비밀번호 변경을 처리하고 있습니다/);
    assert.match(await page.locator('#main-content').innerText(),/QA-271/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    await noPersistedCredentials(page);await retry.focus();
    if(width===390)await page.screenshot({path:new URL('../WIREFRAME/QA/screenshots/password-change-pending-390.png',import.meta.url).pathname});
    await page.keyboard.press('Enter');
    await page.getByText('서버에서 비밀번호 변경 결과를 확인하지 못했습니다. 같은 요청의 결과를 다시 확인해 주세요.',{exact:false}).first().waitFor();
    assert.equal(writes.length,2);await retry.click();await confirmedLogin(f);
    assert.equal(writes.length,3);assert(writes[0].key);
    assert.equal(new Set(writes.map(w=>w.key)).size,1);assert.equal(new Set(writes.map(w=>w.body)).size,1);
    assert.deepEqual(JSON.parse(writes[0].body),{currentPassword:current,newPassword:next});
    assert(writes.every(w=>w.method==='POST'));await noPersistedCredentials(page);assert.deepEqual(f.problems,[]);
    await f.context.close();
  }
  for(const code of ['PASSWORD_STATE_INCONSISTENT','PASSWORD_CHANGE_SESSION_MISMATCH','IDEMPOTENCY_KEY_REUSED']){
    const f=await fixture(390,[{status:409,code}]),{page,writes}=f;
    await submit(page);await f.started;f.releaseFirst();await page.getByText(/문의 번호 QA-271/).first().waitFor();
    assert.equal(await action(page,'retry-live-password-change').count(),0);assert.equal(await page.locator('input[type=password]').count(),0);
    await noPersistedCredentials(page);await page.locator('summary').click();
    const restart=action(page,'restart-live-password-change');
    assert(await restart.isDisabled());await page.locator('#password-recovery-confirmed').check();assert(await restart.isEnabled());
    if(code==='PASSWORD_STATE_INCONSISTENT')await page.screenshot({path:new URL('../WIREFRAME/QA/screenshots/password-change-recovery-390.png',import.meta.url).pathname});
    await restart.click();assert.equal(await page.locator('#current-password').inputValue(),'');
    assert(await page.locator('#current-password').evaluate(el=>document.activeElement===el));
    await submit(page,replacement);await confirmedLogin(f);assert.equal(writes.length,2);
    assert.notEqual(writes[0].key,writes[1].key);assert.equal(JSON.parse(writes[1].body).newPassword,replacement);
    assert.deepEqual(f.problems,[]);await f.context.close();
  }
  console.log('PASS: four viewports, duplicate submit, manual same-key retry, support-only recovery, 204 with expired session, no stored passwords.');
}finally{await browser.close();}
