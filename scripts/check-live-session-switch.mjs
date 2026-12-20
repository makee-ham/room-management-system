#!/usr/bin/env node
// Two real browser tabs, synthetic sessions and intercepted API traffic only.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin='http://127.0.0.1:4177',project='https://aodikrxcczbogjpsjwjt.supabase.co';
const uuid=i=>'58000000-0000-4000-8000-'+String(i).padStart(12,'0');
const jwt=(id,signature)=>'eyJhbGciOiJub25lIn0.'+Buffer.from(JSON.stringify({session_id:uuid(id)})).toString('base64url')+'.'+signature;
const user={role:'maid',displayName:'QA 메이드',profileId:uuid(2),authUserId:uuid(1),mustChangePassword:false};
const session=(id,signature)=>({accessToken:jwt(id,signature),refreshToken:'synthetic-'+signature,expiresAt:Date.now()+3600000,user,remember:true});
const old=session(3,'old'),fresh=session(4,'new'),rotated=session(3,'rotated');
const html=(await readFile('WIREFRAME/index.html','utf8')).replace('\n      void bootApplication();',`
window.__race={
  start(session){
    LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${project}/functions/v1/api',supabaseUrl:'${project}',supabasePublishableKey:'sb_publishable_offline_fixture_not_real_123456',sessionPersistence:'local'});
    LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';LIVE_RUNTIME.authGeneration++;
    state.remote=initialRemoteState();state.role='maid';state.liveView='my';
    state.remote.auth={...state.remote.auth,session,user:session.user,status:'authenticated',remember:true};
    persistLiveSession(session,true);syncAuthState(state);render();syncAssignmentSession();
    showModal({title:'QA 작업',body:'<textarea id="race-draft"></textarea>'});document.querySelector('#race-draft').value='편집 중';
    visibleRoomMemoReads.set('synthetic',{});pendingRoomMemoSaves.set('synthetic',{});pendingPasswordChange={test:true};
    return {key:liveSessionKey(),generation:LIVE_RUNTIME.authGeneration};
  },
  snapshot(){return {scopeState:[visibleRoomMemoReads.has('synthetic'),pendingRoomMemoSaves.has('synthetic'),!!pendingPasswordChange],generation:LIVE_RUNTIME.authGeneration,unread:state.remote.notificationBadge.unreadCount,ids:state.remote.notifications.items.map(n=>n.id),draft:document.querySelector('#race-draft')?.value??null,stored:readStoredLiveSession()?.session?.accessToken};},
  staleRead(){void loadLiveNotifications({quiet:true,list:true});},
  refresh(force){return refreshLiveSession({force}).then(()=>'ok',err=>err.code);},
  write(newSession){localStorage.setItem(liveSessionKey(),JSON.stringify(newSession));}
};`);
const browser=await chromium.launch({headless:true,...(process.env.RMS_CHROMIUM_PATH?{executablePath:process.env.RMS_CHROMIUM_PATH}:{})});
async function scenario(mode){
  const ctx=await browser.newContext({serviceWorkers:'block'}),p=await ctx.newPage(),writer=await ctx.newPage();
  let releaseOld,releaseRefresh,resolveOld,resolveRefresh;
  const oldStarted=new Promise(r=>resolveOld=r),refreshStarted=new Promise(r=>resolveRefresh=r);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await ctx.addInitScript(()=>{window.WebSocket=undefined;});
  await ctx.route('**/*',async route=>{
    const req=route.request(),url=new URL(req.url());
    if(url.origin===origin)return route.fulfill({contentType:'text/html',body:url.pathname==='/index.html'?html:'<title>작성 탭</title>'});
    assert.equal(url.origin,project);
    if(url.pathname==='/auth/v1/token'){
      assert.equal(req.method(),'POST');resolveRefresh();await new Promise(r=>releaseRefresh=r);
      return route.fulfill({status:400,json:{error:'old refresh no longer valid'}});
    }
    assert.equal(req.method(),'GET');
    if(url.pathname.endsWith('/auth/me'))return route.fulfill({json:{user}});
    if(url.pathname.endsWith('/notifications/unread-count'))return route.fulfill({json:{unreadCount:req.headers().authorization==='Bearer '+old.accessToken?50:51}});
    assert(url.pathname.endsWith('/notifications'),url.pathname);
    const isOld=req.headers().authorization==='Bearer '+old.accessToken;
    if(isOld){resolveOld();await new Promise(r=>releaseOld=r);}
    return route.fulfill({json:{notifications:[{id:uuid(isOld?50:51),readAt:null,category:'assignment_changed'}],nextCursor:null}});
  });
  try{
    await Promise.all([p.goto(origin+'/index.html'),writer.goto(origin+'/writer')]);
    const {generation,key}=await p.evaluate(s=>__race.start(s),old);
    if(mode==='rotate'){
      await writer.evaluate(([key,s])=>localStorage.setItem(key,JSON.stringify(s)),[key,rotated]);
      await p.waitForFunction(auth=>__race.snapshot().stored===auth,rotated.accessToken);
      await p.waitForTimeout(100);
      const model=await p.evaluate(()=>__race.snapshot());assert.equal(model.generation,generation);assert.equal(model.draft,'편집 중');assert.deepEqual(model.scopeState,[true,true,true]);return;
    }
    await p.evaluate(()=>__race.staleRead());await oldStarted;
    if(mode==='event')await writer.evaluate(([key,s])=>localStorage.setItem(key,JSON.stringify(s)),[key,fresh]);
    else if(mode==='early'){
      await p.evaluate(s=>__race.write(s),fresh);
      assert.equal(await p.evaluate(()=>__race.refresh(false)),'SESSION_CHANGED');
    }else{
      const pending=p.evaluate(()=>__race.refresh(true));await refreshStarted;
      await p.evaluate(s=>__race.write(s),fresh);releaseRefresh();
      assert.equal(await pending,'SESSION_CHANGED');
    }
    await p.waitForFunction(prev=>__race.snapshot().generation>prev,generation);
    await p.waitForFunction(()=>__race.snapshot().unread===51);
    await p.evaluate(()=>__race.staleRead());
    await p.waitForFunction(id=>__race.snapshot().ids.includes(id),uuid(51));
    releaseOld();await p.waitForTimeout(60);await p.waitForFunction(id=>__race.snapshot().ids.includes(id),uuid(51));
    const model=await p.evaluate(()=>__race.snapshot());
    assert.deepEqual(model.scopeState,[false,false,false]);assert.equal(model.draft,null);assert.deepEqual(model.ids,[uuid(51)]);assert.equal(model.stored,fresh.accessToken);
    assert.deepEqual(errors,[]);
  }finally{await ctx.close();}
}
try{
  for(const mode of ['rotate','event','early','in-flight'])await scenario(mode);
  console.log('PASS same-session rotation preserves a draft; same-account replacement via storage, early refresh and competing refresh discards prior reads and restores the new session.');
}finally{await browser.close();}
