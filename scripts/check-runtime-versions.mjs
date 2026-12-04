// Isolated developer overview. The browser receives only local, synthetic responses.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const {chromium} = createRequire(import.meta.url)('playwright');
const source = await readFile(process.env.RMS_QA_SOURCE || 'WIREFRAME/index.html', 'utf8');
const origin = 'http://127.0.0.1:4589';
const backend = 'https://aodikrxcczbogjpsjwjt.supabase.co';
const hook = `window.__versionQA = {
  open(role) {
    LIVE_RUNTIME.authGeneration++;
    LIVE_RUNTIME.mode='live'; LIVE_RUNTIME.status='ready';
    LIVE_RUNTIME.config=normalizeRuntimeConfig({supabaseUrl:'${backend}',apiBaseUrl:'${backend}/functions/v1/api',supabasePublishableKey:'sb_publishable_abcdefghijklmnopqrstuvwxyz1234'});
    state.remote=initialRemoteState(); state.role=role; state.liveView='overview'; state.detail=null;
    state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId:'qa',displayName:'QA',role,mustChangePassword:false},
      session:{accessToken:'qa',expiresAt:Date.now()+3600000}};
    syncAuthState(state); render();
    return loadLiveDeveloperStatus();
  },
  refresh: loadLiveDeveloperStatus
};`;
const html = source.replace('      void bootApplication();', hook);
assert.notEqual(source, html);
const browser = await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE});
const context = await browser.newContext({viewport:{width:390,height:900},serviceWorkers:'block'});
const page = await context.newPage();
page.setDefaultTimeout(5000);
const errors = [], unexpected = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', msg => { if (['warning','error'].includes(msg.type()) && !msg.text().startsWith('Failed to load resource:')) errors.push(msg.text()); });
const full = {releaseVersion:'1.0.8',apiSchemaVersion:'0.6.0',apiVersion:'0.6.0'};
let src = full, overviewOnly = false, failure = false, developerReads = 0, env = 'production', delay = null;
await page.route('**/*', async route => {
  const url = new URL(route.request().url());
  if (url.origin === origin) return route.fulfill(url.pathname==='/index.html'?{contentType:'text/html',body:html}:{status:204});
  if (url.origin !== backend || route.request().method() !== 'GET') {unexpected.push(url.pathname);return route.abort();}
  const path = url.pathname.split('/').at(-1);
  const runtime = {environment:env,projectRef:'qa-'+env,runtime:{name:'deno',version:'2.1.4'},source:src};
  const values = {'overview':{overview:{runtime}},'runtime-status':{runtime:overviewOnly?null:runtime},
    'database-status':{database:{databaseReachable:true,rlsValid:true,migrationDrift:'equal'}},'scheduler-status':{scheduler:{status:'healthy'}}};
  if (!Object.hasOwn(values,path)) {unexpected.push(url.pathname);return route.abort();}
  developerReads++;
  if (path === 'runtime-status' && delay) {
    const held = delay;
    delay = null;
    held.started.resolve();
    await held.release.promise;
  }
  const failed = failure && path==='runtime-status';
  return route.fulfill({status:failed?503:200,contentType:'application/json',body:JSON.stringify(failed?{error:{code:'SERVICE_UNAVAILABLE'},requestId:'qa-failure'}:values[path])});
});
try {
  await page.goto(origin+'/index.html');
  await page.evaluate(()=>__versionQA.open('developer'));
  const card = page.locator('section').filter({has: page.getByRole('heading',{name:'Edge runtime',exact:true})}).last();
  const value = label => card.locator('.info-item').filter({has:card.page().getByText(label,{exact:true})}).locator('strong').innerText();
  const check = async (field,expected) => assert.equal(await value(field),expected);
  const refresh = async () => { await page.getByRole('button',{name:'새로고침',exact:true}).click(); await card.waitFor(); };
  if (process.env.RMS_QA_SOURCE) {
    await check('API 버전','0.6.0');
  } else {
    await check('백엔드 릴리스','v1.0.8');await check('API 명세','0.6.0');await check('실행 엔진','deno 2.1.4');
    assert.equal(await card.locator('small').count(),0);
  }
  for (const width of [360,390,768,1440]) {
    await page.setViewportSize({width,height:900});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    if (process.env.RMS_QA_SCREENSHOT && [390,1440].includes(width)) {
      await card.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
      await card.screenshot({path:process.env.RMS_QA_SCREENSHOT+'-'+width+'.png'});
    }
  }
  if (!process.env.RMS_QA_SOURCE) {
    src={apiVersion:'0.5.9'}; await refresh();await check('백엔드 릴리스','확인 불가(이전 응답)');await check('API 명세','0.5.9');
    src={releaseVersion:' ',apiSchemaVersion:4,apiVersion:null};await refresh();await check('API 명세','확인 불가');
    overviewOnly=true;src={releaseVersion:'<b>demo</b>',apiSchemaVersion:'0.7',apiVersion:'0.6'};
    await refresh();await check('백엔드 릴리스','v<b>demo</b>');assert.equal(await card.locator('b').count(),0);
    await check('API 명세','0.7');assert.match(await card.locator('small').innerText(),/0\.6/);overviewOnly=false;

    const held = {started:Promise.withResolvers(),release:Promise.withResolvers()};
    delay=held; src={releaseVersion:'old'}; const old=page.evaluate(()=>__versionQA.refresh());
    await held.started.promise;
    env='preview';src={releaseVersion:'new',apiVersion:'0.7'};await page.evaluate(()=>__versionQA.refresh());
    held.release.resolve();await old;
    await check('백엔드 릴리스','vnew');await check('project ref','qa-preview');
    failure=true; await page.evaluate(()=>__versionQA.refresh());
    assert.equal(await card.count(),0);await page.getByRole('button',{name:'다시 불러오기'}).waitFor();failure=false;
    const ended = {started:Promise.withResolvers(),release:Promise.withResolvers()};
    const before=developerReads;
    delay=ended; const oldDeveloper=page.evaluate(()=>__versionQA.refresh());
    await ended.started.promise;
    await page.evaluate(()=>__versionQA.open('admin'));await page.evaluate(()=>__versionQA.open('maid'));
    ended.release.resolve();await oldDeveloper;
    assert.equal(developerReads,before+4);assert.equal(await card.count(),0);
  }
  assert.deepEqual(errors,[]);assert.deepEqual(unexpected,[]);
  console.log('PASS: developer runtime versions, legacy/absent/conflicting/escaped fields, latest read, error, permissions, four viewports');
} finally {await browser.close();}
