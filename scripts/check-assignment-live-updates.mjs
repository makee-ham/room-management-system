#!/usr/bin/env node
// Auth, browser audio, private channels, and all operational requests are fixtures.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin='http://127.0.0.1:4177',project='https://aodikrxcczbogjpsjwjt.supabase.co';
const id=n=>'67000000-0000-4000-8000-'+String(n).padStart(12,'0');
const token=n=>'eyJhbGciOiJub25lIn0.'+Buffer.from(JSON.stringify({session_id:id(n)})).toString('base64url')+'.test';
const template=await readFile('WIREFRAME/index.html','utf8');
const workerSource=await readFile('WIREFRAME/sw.js','utf8');
const browser=await chromium.launch({headless:true,...(process.env.RMS_CHROMIUM_PATH?{executablePath:process.env.RMS_CHROMIUM_PATH}:{})});
const context=await browser.newContext({serviceWorkers:'block'});
const errors=[],pages=[];
const state=new Map();
const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(new Date());
const row=(n,actor)=>({assignmentId:id(n),roomId:id(n+100),cleaningTargetId:id(n+200),maidProfileId:id(actor),maidDisplayName:'QA 메이드',roomNumber:String(210+n),roomTypeCode:'standard',roomTypeName:'스탠다드',serviceDate:date,planningDate:date,revision:1,notifiedAt:date+'T01:00:00Z',availableFrom:date+'T01:00:00Z',isCurrent:true});
const notice=n=>({id:id(n),title:'배정 변경',body:'최신 배정을 확인해 주세요.',category:'assignment_changed',occurredAt:date+'T01:00:00Z',readAt:null});
function fixtures(n){if(!state.has(n))state.set(n,{rows:[],notices:[notice(81)],queries:0});return state.get(n);}
const hook=`
window.liveQA={
  login(role,n,accessToken){
    stopAssignmentUpdates();LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';LIVE_RUNTIME.authGeneration++;
    LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${project}/functions/v1/api',supabaseUrl:'${project}',supabasePublishableKey:'sb_publishable_qa_fixture_not_a_real_key_1234567890',featureFlags:{optionalCleaningWorkflow:true}});
    state.remote=initialRemoteState();state.role=role;state.liveView=role==='admin'?'today':'my';
    const user={role,profileId:n,displayName:role==='admin'?'QA 관리자':'QA 메이드'};
    state.remote.auth={...state.remote.auth,status:'authenticated',user,session:{accessToken,expiresAt:Date.now()+3600000}};
    cleaningState().status='ready';syncAuthState(state);render();syncAssignmentSession();
  },
  loadWork(){return loadLiveMaidCleaning({quiet:true});},
  refreshWork(){return refreshVisibleAssignmentData(assignmentUpdates);},
  badge(){return loadLiveNotifications({quiet:true});},
  view(view){state.liveView=view;render();},
  connected(){return assignmentUpdates?.connected??false;},
  get(){return {date:cleaningState().serviceDate,amount:state.remote.notificationBadge.unreadCount,home:state.remote.homeAssignments.items?.length,rows:cleaningState().assignments.map(x=>x.assignmentId)};},
  renew(token){state.remote.auth.session.accessToken=token;syncAssignmentSession();},
  changeDate(value){resetLiveCleaningDate(value);},
  addJob(id){LIVE_PHOTO_QUEUE.push({assignmentId:id,attemptId:'qa-attempt',error:{code:'UPLOAD_PENDING'},generation:LIVE_RUNTIME.authGeneration});},
  jobs:()=>LIVE_PHOTO_QUEUE.map(x=>x.assignmentId),
  hold(card){card.innerHTML+='<textarea data-qa-draft></textarea>';const area=card.querySelector('textarea[data-qa-draft]');area.value='작성 중';area.focus();},
  modal(){showModal({title:'작성 중',body:'<textarea id="qa-modal-draft"></textarea>'});},
  close(){rawCloseModal();},
  poke(){resumeAssignmentUpdates();},
  online(){window.dispatchEvent(new Event('online'));},
  poll(){const timer=window.__timers.findLast(t=>t.ms>=15000&&t.ms<=60000&&t.id===assignmentUpdates?.timer);if(!timer)throw Error('No active verification timer');clearTimeout(timer.id);timer.cb();return timer.ms;},
};`;
const app=template.replace('\n      void bootApplication();',hook);
async function pageFor(n,role='maid',supported=true){
  const p=await context.newPage(), fixture=fixtures(n);
  const result={p,n,role,release:null,block:false,reads:[]};pages.push(result);
  p.on('pageerror',err=>errors.push(err.message));
  p.on('console',msg=>{if(['warning','error'].includes(msg.type()))errors.push(msg.text());});
  await p.addInitScript(({supported})=>{
    window.__tones=0;window.__timers=[];const realTimeout=window.setTimeout;
    window.setTimeout=(cb,ms,...args)=>{const timer=realTimeout(cb,ms,...args);if([15000,30000,60000].includes(ms))window.__timers.push({cb,ms,id:timer});return timer;};
    window.AudioContext=class{constructor(){this.state='running';this.currentTime=0;}createGain(){return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}};}createOscillator(){return {frequency:{},connect(){},start(){window.__tones++;},stop(){},disconnect(){}};}};
    window.__sockets=[];window.__rejectJoin=false;
    window.WebSocket=supported?class{
      constructor(url){this.url=String(url);this.sent=[];window.__sockets.push(this);setTimeout(()=>this.onopen?.(),2);}
      send(raw){const msg=JSON.parse(raw);this.sent.push(msg);if(msg.event==='phx_join'){this.topic=msg.topic;setTimeout(()=>this.onmessage?.({data:JSON.stringify({topic:this.topic,event:'phx_reply',ref:msg.ref,payload:{status:window.__rejectJoin?'error':'ok'}})}),2);}}
      close(){this.closed=true;}
    }:undefined;
    Object.defineProperty(Notification,'permission',{get:()=>'denied'});
  },{supported});
  await p.route('**/*',async route=>{
    const req=route.request(),url=new URL(req.url());
    if(url.origin===origin)return route.fulfill(url.pathname==='/index.html'?{contentType:'text/html',body:app}:{status:200,body:''});
    assert.equal(url.origin,project);
    const endpoint=url.pathname.replace('/functions/v1/api','');
    result.reads.push(endpoint);
    assert.equal(req.method(),endpoint==='/v1/attempts/current/batch'?'POST':'GET');
    let data;
    if(endpoint==='/v1/assignments'){
      fixture.queries++;
      const snapshot=structuredClone(fixture.rows);
      if(result.block){result.block=false;await new Promise(resolve=>result.release=resolve);}
      data={assignments:snapshot};
    }else if(endpoint==='/v1/rooms'){
      assert.equal(role,'admin');assert.equal(url.searchParams.get('serviceDate'),date);data={rooms:[]};
    }else if(endpoint==='/v1/assignments/commit-impact'){
      assert.equal(role,'admin');assert.equal(url.searchParams.get('serviceDate'),date);
      data={impact:{serviceDate:date,committableDrafts:[],blockedDrafts:[],remainingUnassignedTargets:[]}};
    }else if(endpoint==='/v1/notifications/unread-count')data={unreadCount:fixture.notices.filter(n=>!n.readAt).length};
    else if(endpoint==='/v1/notifications')data={notifications:fixture.notices,nextCursor:null};
    else if(endpoint.endsWith('/fixed-memo')){
      const roomId=endpoint.split('/')[3];
      assert(fixture.rows.some(row=>row.roomId===roomId&&row.maidProfileId===id(n)));
      data={fixedMemo:{roomId,memo:'고정 메모 QA '+roomId,version:1,updatedAt:new Date().toISOString()}};
    }
    else if(endpoint==='/v1/attempts/current/batch'){
      const ids=req.postDataJSON().assignmentIds;
      data={items:fixture.rows.filter(r=>ids.includes(r.assignmentId)).map(r=>({assignmentId:r.assignmentId,assignmentRevision:r.revision,attempt:null}))};
    }
    else if(endpoint==='/v1/inspections')data={submissions:[]};
    else if(endpoint==='/v1/assignment-change-requests')data={requests:[]};
    else if(endpoint==='/v1/auth/me')data={user:{profileId:id(n),role,displayName:'QA',mustChangePassword:false}};
    else throw Error('Unexpected read '+endpoint);
    await route.fulfill({json:data});
  });
  await p.goto(origin+'/index.html');
  await p.evaluate(([role,n,auth])=>liveQA.login(role,n,auth),[role,id(n),token(n)]);
  if(supported)await p.waitForFunction(()=>window.__sockets[0]?.topic&&liveQA.get().amount>0,null,{timeout:5000});
  return result;
}
async function signal(page,idNum=93,changed=['assignments'],notificationId=null){
  await page.evaluate(([eventId,changed,notificationId])=>{const socket=window.__sockets.at(-1);socket.onmessage?.({data:JSON.stringify({topic:socket.topic,event:'broadcast',payload:{event:'changed',payload:{version:1,eventId,changed,notificationId}}})});},[id(idNum),changed,notificationId]);
}
try{
  const a=await pageFor(1),b=await pageFor(2),admin=await pageFor(3,'admin');
  const topic=await a.p.evaluate(()=>__sockets[0].topic);
  assert.equal(topic,'realtime:rms-updates-v1:'+createHash('sha256').update(id(1)).digest('hex'));
  assert.notEqual(topic,await b.p.evaluate(()=>__sockets[0].topic));
  const join=await a.p.evaluate(()=>({url:__sockets[0].url,join:__sockets[0].sent[0]}));
  assert(!join.url.includes(token(1))&&!join.url.includes(id(1))&&!join.url.includes(topic));
  assert.equal(join.join.payload.config.private,true);assert.equal(join.join.payload.access_token,token(1));
  await a.p.evaluate(value=>liveQA.renew(value),token(1)+'refreshed');
  assert.equal(await a.p.evaluate(()=>__sockets[0].sent.at(-1).event),'access_token');
  const initialReads=fixtures(1).queries;
  fixtures(1).notices.push(notice(80));await signal(a.p,94,['notifications']);
  await a.p.waitForFunction(()=>liveQA.get().amount===2);
  assert.equal(fixtures(1).queries,initialReads,'notification-only signal must skip assignments');
  fixtures(1).notices.pop();
  const aRow=row(12,1),other=row(13,2);
  fixtures(1).rows=[aRow];fixtures(3).rows=[aRow];
  fixtures(1).notices.push(notice(82));await Promise.all([signal(a.p),signal(admin.p)]);
  await a.p.locator('[data-maid-room-task]').waitFor();await a.p.waitForFunction(()=>liveQA.get().amount===2);
  await admin.p.waitForFunction(()=>liveQA.get().home===1);
  assert.equal(admin.reads.filter(path=>path==='/v1/rooms').length,1);
  assert.equal(admin.reads.filter(path=>path==='/v1/assignments/commit-impact').length,1);
  assert.equal(await b.p.locator('[data-maid-room-task]').count(),0);
  await a.p.locator('[data-action="cleaning-maid-room-toggle"]').click();
  await a.p.getByText('고정 메모 QA '+aRow.roomId,{exact:true}).waitFor();
  assert.equal(await b.p.locator('room-fixed-memo').count(),0);
  await a.p.evaluate(id=>{liveQA.hold(document.querySelector('[data-maid-room-task]'));liveQA.addJob(id);liveQA.modal();},aRow.assignmentId);
  await a.p.locator('#qa-modal-draft').fill('모달 초안');
  fixtures(1).rows=[{...aRow,revision:2},row(14,1)];await signal(a.p);
  await a.p.waitForFunction(()=>document.querySelectorAll('[data-maid-room-task]').length===2);
  assert.equal(await a.p.getByText('고정 메모 QA '+aRow.roomId,{exact:true}).count(),0);
  assert.equal(await a.p.locator('[data-qa-draft]').inputValue(),'작성 중');
  assert.equal(await a.p.locator('#qa-modal-draft').inputValue(),'모달 초안');assert.equal((await a.p.evaluate(()=>liveQA.jobs())).length,1);
  await a.p.evaluate(()=>{liveQA.close();window.dispatchEvent(new Event('online'));});
  await new Promise(r=>setTimeout(r,170));assert.equal(await a.p.locator('[data-qa-draft]').inputValue(),'작성 중');
  fixtures(1).rows=[row(14,1)];fixtures(2).rows=[other];
  await Promise.all([signal(a.p),signal(b.p)]);await b.p.locator('[data-maid-room-task]').waitFor();
  await a.p.waitForFunction(()=>liveQA.jobs().length===0&&document.querySelectorAll('[data-maid-room-task]').length===1);
  await a.p.evaluate(()=>liveQA.view('more'));
  await a.p.locator('.toast-region .toast').first().waitFor({state:'hidden'});
  for(const width of [360,390,768,1440]){
    await a.p.setViewportSize({width,height:950});
    const toggle=a.p.getByRole('button',{name:'알림음 켜기'});await toggle.waitFor();
    assert((await toggle.boundingBox()).height>=44);
    assert(await a.p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await toggle.focus();assert(await toggle.evaluate(el=>el===document.activeElement));
    if([390,1440].includes(width))await a.p.screenshot({path:'WIREFRAME/QA/screenshots/assignment-notice-sound-'+width+'.png'});
  }
  await a.p.getByRole('button',{name:'알림음 켜기'}).click();await a.p.getByRole('button',{name:'소리 테스트'}).click();
  assert.equal(await a.p.evaluate(()=>__tones),1);
  const duplicate=await pageFor(1);
  await duplicate.p.evaluate(()=>liveQA.view('more'));await duplicate.p.getByRole('button',{name:'소리 테스트'}).click();
  assert.equal(await duplicate.p.evaluate(()=>__tones),1);
  fixtures(1).notices[0].readAt=new Date().toISOString();fixtures(1).notices.push(notice(83));
  await Promise.all([a.p,duplicate.p,a.p].map(page=>signal(page,95,['notifications'],id(83))));
  await a.p.waitForFunction(()=>liveQA.get().amount===2);await duplicate.p.waitForFunction(()=>liveQA.get().amount===2);
  await new Promise(resolve=>setTimeout(resolve,130));
  assert.equal((await a.p.evaluate(()=>__tones))+(await duplicate.p.evaluate(()=>__tones)),3);
  fixtures(1).notices.at(-1).readAt=new Date().toISOString();await signal(a.p);await signal(duplicate.p);
  await a.p.getByRole('button',{name:'알림음 끄기'}).click();fixtures(1).notices.push(notice(84));await signal(a.p,96,['notifications'],id(84));
  await a.p.waitForFunction(()=>liveQA.get().amount===2);
  assert.equal((await a.p.evaluate(()=>__tones))+(await duplicate.p.evaluate(()=>__tones)),3);
  const fallback=await pageFor(4,'maid',false);
  assert.equal(await fallback.p.evaluate(()=>liveQA.poll()),15000);
  await fallback.p.waitForFunction(()=>liveQA.get().amount===1);
  fixtures(4).rows=[row(16,4)];await fallback.p.evaluate(()=>liveQA.online());await fallback.p.locator('[data-maid-room-task]').waitFor();
  a.block=true;await signal(a.p);while(!a.release)await new Promise(r=>setTimeout(r,10));
  await a.p.evaluate(()=>liveQA.changeDate('2027-01-01'));a.release();await new Promise(r=>setTimeout(r,160));
  assert.equal(await a.p.evaluate(()=>liveQA.get().date),'2027-01-01');
  assert.equal(await a.p.evaluate(()=>liveQA.get().rows.length),0);
  const socketPage=b.p;
  await socketPage.evaluate(()=>{window.__rejectJoin=true;__sockets.at(-1).onclose();});
  assert.equal(await socketPage.evaluate(()=>liveQA.poll()),15000);
  await socketPage.waitForFunction(()=>__sockets.length>=2&&__sockets.at(-1).closed);
  assert.equal(await socketPage.evaluate(()=>liveQA.poll()),30000);
  await socketPage.waitForFunction(()=>__sockets.length>=3&&__sockets.at(-1).closed);
  await socketPage.evaluate(()=>window.__rejectJoin=false);
  assert.equal(await socketPage.evaluate(()=>liveQA.poll()),60000);
  await socketPage.waitForFunction(()=>liveQA.connected());
  const newCounts=fixtures(2).queries;
  for(let n=0;n<6;n++)await signal(socketPage,101+n);
  await new Promise(r=>setTimeout(r,390));
  assert(fixtures(2).queries-newCounts<=2,'burst handling must not trigger a read per event');
  const delivered=await a.p.evaluate(async source=>{
    const handlers={},messages=[];
    const self={location:new URL(location.origin+'/sw.js'),addEventListener:(type,fn)=>handlers[type]=fn,
      registration:{showNotification:async()=>{throw Error('Blocked by OS');}},
      clients:{matchAll:async()=>[{postMessage:value=>messages.push(value)}]}};
    new Function('self',source)(self);let done;
    handlers.push({data:{json:()=>({kind:'assignment_changed',route:'more'})},waitUntil:p=>done=p});
    try{await done;}catch{}
    return messages;
  },workerSource);
  assert.deepEqual(delivered,[{type:'PUSH_RECEIVED'}]);
  const measured=await pageFor(5,'maid',false),dataset=fixtures(5);
  dataset.notices=Array.from({length:123},(_,n)=>({...notice(500+n),resolvedAt:date+'T01:00:00Z'}));
  await measured.p.evaluate(()=>liveQA.badge());
  assert.equal((await measured.p.evaluate(()=>liveQA.get())).amount,123);
  assert.equal(measured.reads.filter(p=>p==='/v1/notifications').length,0);
  for(const count of [0,1,10,20]){
    dataset.rows=Array.from({length:count},(_,n)=>row(30+n,5));
    for(const method of ['loadWork','loadWork','refreshWork']){
      measured.reads.length=0;
      await measured.p.evaluate(key=>liveQA[key](),method);
      assert.equal(measured.reads.filter(p=>p==='/v1/attempts/current/batch').length,count?1:0);
      assert.equal(measured.reads.filter(p=>p==='/v1/attempts/current').length,0);
    }
  }
  // Hold an authenticated read, end the session, and let it finish afterwards.
  fallback.block=true;await fallback.p.evaluate(()=>liveQA.online());
  while(!fallback.release)await new Promise(r=>setTimeout(r,10));
  await fallback.p.evaluate(()=>liveQA.login('maid','test-next-actor','new-test-session'));
  fallback.release();await new Promise(r=>setTimeout(r,160));
  assert.equal(await fallback.p.evaluate(()=>liveQA.get().rows.length),0);
  // Both arrival orders share the page/worker audio claim, while retaining a visible push.
  await a.p.evaluate(()=>liveQA.view('more'));
  await a.p.getByRole('button',{name:'알림음 켜기'}).click();
  const pushTo=async number=>a.p.evaluate(async ([source,notificationId])=>{
    const handlers={},shown=[];
    const self={location:new URL(location.origin+'/sw.js'),addEventListener:(type,fn)=>handlers[type]=fn,
      registration:{showNotification:async(title,options)=>shown.push({title,options})},clients:{matchAll:async()=>[]}};
    new Function('self',source)(self);let done;
    handlers.push({data:{json:()=>({payloadVersion:1,notificationId,deepLink:{kind:'payrollProfile',entityId:notificationId}})},waitUntil:p=>done=p});
    await done;return shown;
  },[workerSource,id(number)]);
  const beforeTone=await a.p.evaluate(()=>__tones);
  await signal(a.p,990,['notifications'],id(991));
  await a.p.waitForFunction(count=>__tones===count,beforeTone+1);
  assert.equal((await pushTo(991))[0].options.silent,true,'realtime first: push remains visible but silent');
  assert.equal((await pushTo(992))[0].options.silent,false,'push first: OS may play the one sound');
  await signal(a.p,993,['notifications'],id(992));await a.p.evaluate(()=>liveQA.badge());
  assert.equal(await a.p.evaluate(()=>__tones),beforeTone+1,'push first suppresses the duplicate page tone');
  assert.deepEqual(errors,[]);
  console.log('PASS private sockets, account separation, token refresh, admin home, assignment add/recall, draft/modal/upload preservation, sound dedupe and mute, offline fallback, stale date, 4 viewport widths');
}finally{await browser.close();}
