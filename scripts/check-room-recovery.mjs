import assert from 'node:assert/strict';
import {readFile, mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';

const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_CHROMIUM||undefined,args:['--no-sandbox']});
const before=process.env.RMS_QA_BASE_REF;
const beforeMulti=process.argv.includes('--before-multi');
assert(!beforeMulti||before,'set RMS_QA_BASE_REF to the revision before the multi-room selector');
const source=before?execFileSync('git',['show',before+':WIREFRAME/index.html'],{encoding:'utf8',maxBuffer:8*1024*1024}):await readFile('WIREFRAME/index.html','utf8');
const assets=process.env.RMS_QA_OUTPUT;
if(assets)await mkdir(assets,{recursive:true});
const room={id:'80000000-0000-4000-8000-000000000001',roomNumber:'901',roomTypeCode:'standard',roomTypeName:'스탠다드',elevatorZone:'A',stateVersion:3,projectionMode:'LIVE',allocationBlocked:false,arrival:{status:'NONE',reasonCodes:[]},dataStatus:'verified',cleaningRequired:true,candleCount:2,reasonCodes:[],readinessReasonCodes:['CLEANING_REQUIRED'],primaryDisplayStatus:'READY',detailConditionCodes:[],occupied:false,allocationReady:false};
const catalog=['1203','902','101','1012','207','305'].map((number,index)=>({
    ...room,id:'80000000-0000-4000-8000-'+String(index+10).padStart(12,'0'),roomNumber:number,stateVersion:index+10
  }));
const [large,blocked,affected,failed,ordinary,unchanged]=catalog;
const plans={
    [large.id]:{earnings:false,candles:1},[blocked.id]:{anomaly:true,blocked:true,earnings:false,candles:0},
    [affected.id]:{anomaly:true,earnings:true,candles:0},[failed.id]:{previewError:true},
    [ordinary.id]:{earnings:false,candles:0},[unchanged.id]:{unchanged:true,earnings:false,candles:0}
  };
const hook=`
  const originalRecoveryApi=apiRequest;
  window.qa={
    mode:'ok', calls:[], setup(rooms,scenario={}){
      qa.mode='ok';qa.retried=0;qa.calls=[];qa.previewReceipts={};qa.resolve=null;qa.scenario=scenario;
      clearLiveAuthSurface();
      LIVE_RUNTIME.authGeneration++;rawCloseModal();LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
      LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'https://example.invalid/functions/v1/api',supabaseUrl:'https://example.invalid',supabasePublishableKey:'sb_publishable_abcdefghijklmnopqrstuvwxyz1234',featureFlags:{optionalCleaningWorkflow:true}});
      state.remote=initialRemoteState();state.role='admin';state.liveView='rooms';liveRoomDetail=null;
      const date=liveKstIsoDate();state.remote.operationalDate=date;state.selectedDate=date;
      state.remote.auth={...state.remote.auth,status:'authenticated',user:{id:'test-admin',profileId:'test-admin',role:'admin',displayName:'데모 관리자',status:'active',mustChangePassword:false},session:{accessToken:'fixture',expiresAt:Date.now()+3600000}};
      for(const key of ['rooms','accounts','roomTypes','reservations','notifications','availability','complaints','payroll','cleaningHistory'])Object.assign(state.remote[key],{status:'ready',lastSuccessAt:new Date().toISOString()});
      state.remote.rooms.items=rooms;state.remote.roomProjection={date,status:'ready',items:rooms,lastSuccessAt:new Date().toISOString()};cleaningState().status='ready';syncAuthState(state);
      apiRequest=async(path,options={})=>{
        const {mode}=qa;
        const room=rooms.find(r=>path.split('/')[3]===r.id);
        // Visible cards also request their memo. Keep that independent GET out of the correction command log.
        if(room&&path.endsWith('/fixed-memo')&&(options.method||'GET')==='GET'){
          return {data:{fixedMemo:{roomId:room.id,version:0,memo:null,updatedAt:null}}};
        }
        const plan=scenario.plans?.[room?.id]||{};
        qa.calls.push({path,method:options.method||'GET',body:options.body,idempotencyKey:options.idempotencyKey});
        if(scenario.correction&&path.startsWith('/v1/reservations?'))return {data:{reservations:[{id:'80000000-0000-4000-8000-000000000022',roomId:rooms[0].id,reservationType:'standard',status:'active',checkInAt:'2026-03-01T10:00:00+09:00',checkOutAt:'2026-03-02T11:00:00+09:00',version:3}]}};
        if(path.endsWith('/occupancy-corrections')){
          if(mode==='conflict')throw new ApiRequestError('stale',{status:409,code:'STALE_VERSION'});
          const {reservationId,occupied,effectiveAt}=options.body;
          rooms=rooms.map(r=>({...r,occupied,stateVersion:r.stateVersion+1}));
          return {data:{correction:{roomId:room.id,reservationId,occupied,effectiveAt,correctionId:'80000000-0000-4000-8000-000000000099',recordedAt:new Date().toISOString(),roomStateVersion:room.stateVersion+1}}};
        }
        if(path.endsWith('/recovery-candidates')){
          if(mode==='delay')await new Promise(resolve=>qa.resolve=resolve);
          if(mode==='error')throw new ApiRequestError('synthetic error',{status:503});
          const candidates=mode==='empty'?[]:rooms.filter(r=>!scenario.plans||scenario.plans[r.id]?.anomaly).map(r=>({
            roomId:r.id,roomNumber:r.roomNumber,displayStatus:'READY',readinessStatus:'CHECKIN_BLOCKED',
            reasonCodes:['CLEANING_REQUIRED'],recommendedAction:'PREVIEW_READY_CORRECTION'
          }));
          return {data:{evaluatedAt:new Date().toISOString(),candidates}};
        }
        if(path.endsWith('/ready-correction/preview')){
          if(!room)throw Error('Unexpected preview room');
          if(plan.holdPreview)await new Promise(resolve=>qa.resolve=resolve);
          if(plan.previewError)throw new ApiRequestError('synthetic preview failure',{status:503});
          const at=Date.now()-(mode==='expired'||plan.expired?360000:0);
          const blocked=mode==='blocked'||plan.blocked===true;
          const earnings=plan.earnings??true,candles=plan.candles??2;
          const preview={roomId:room.id,targetStatus:'READY',roomStateVersion:room.stateVersion,canApply:!blocked,blockingReasons:blocked?['RESERVATION_CURRENT']:[],requiresConfirmation:true,
            requiresEarningAcknowledgement:earnings,effects:{cleaningTargets:scenario.single?[{cleaningTargetId:'target',assignmentId:null,attemptId:null,attemptStatus:null,fieldCompleted:false,hasSubmission:false}]:earnings?[{cleaningTargetId:'target',assignmentId:'assignment',attemptId:'attempt',attemptStatus:'field_completed',fieldCompleted:true,hasSubmission:false}]:[],
              operationBlockIds:plan.unchanged?[]:['block'],roomIssueIds:plan.unchanged?[]:['issue'],candleCount:candles,displayStatusOverride:plan.unchanged?null:'READY'},
            warnings:[...(earnings?['CANCEL_WITHOUT_NEW_EARNINGS']:[]),...(candles?['PHYSICAL_CANDLE_REMOVAL_REQUIRED']:[])],impactFingerprint:scenario.plans?room.stateVersion.toString(16).padStart(64,'0'):'c'.repeat(64),
            evaluatedAt:new Date(at).toISOString().replace('Z','123Z'),expiresAt:new Date(at+300000).toISOString().replace('Z','456Z')};
          qa.previewReceipts[room.id]=preview;
          return {data:{preview}};
        }
        if(path.endsWith('/ready-correction')){
          if(!room)throw Error('Unexpected correction room');
          if(scenario.single){
            if(options.method!=='POST'||options.body?.confirmed!==true||options.body.expectedRoomVersion!==room.stateVersion||options.body.targetStatus!=='READY'||!options.idempotencyKey)throw Error('invalid ready command');
          }
          if(plan.holdApply)await new Promise(resolve=>qa.resolve=resolve);
          if(mode==='conflict'||plan.conflict)throw new ApiRequestError('race',{status:409,code:'ROOM_READY_PREVIEW_STALE'});
          if(mode==='lost'||plan.lost)throw new ApiRequestError('lost',{timeout:true});
          if(plan.failed)throw new ApiRequestError('denied',{status:403,code:'ROOM_READY_CORRECTION_FORBIDDEN'});
          if(!scenario.plans||scenario.single){
            qa.mode='empty';
            rooms=rooms.map(r=>r.id===room.id?{...room,serviceDate:date,stateVersion:room.stateVersion+1,cleaningRequired:false,allocationReady:true,candleCount:0,readinessReasonCodes:[]}:r);
          }
          return {data:{correction:{roomId:room.id,targetStatus:'READY',roomStateVersion:room.stateVersion+1,recordedAt:new Date().toISOString(),cancelledCleaningTargetIds:['target'],releasedOperationBlockIds:[],resolvedRoomIssueIds:[],candlesCleared:!scenario.single}}};
        }
        if(path==='/v1/rooms'||path.startsWith('/v1/rooms?')){
          if(scenario.catalogError||scenario.delayRead&&qa.mode==='empty'&&!qa.retried++){throw new ApiRequestError('catalog unavailable',{status:503});}
          return {data:{rooms,serviceDate:date}};
        }
        if(room&&path==='/v1/rooms/'+room.id)return {data:{room}};
        if(room&&path.startsWith('/v1/rooms/'+room.id+'/'))return {data:{roomId:room.id,roomStateVersion:room.stateVersion,items:[],nextCursor:null}};
        return {data:{operations:[],blocks:[],issues:[],items:[],assignments:[],reservations:[],inspections:[],changeRequests:[],nextCursor:null}};
      };
      render();
    }, role(role){state.remote.auth.user.role=role;}, changeSession(){LIVE_RUNTIME.authGeneration++;},
    open(id){openReadyRecovery(id,'901',document.activeElement);},
    holdAccessRenewal(){
      const mockRequest=apiRequest,originalAccess=ensureLiveAccessToken;
      ensureLiveAccessToken=async()=>new Promise(resolve=>qa.finishRenewal=()=>resolve('synthetic-access'));
      apiRequest=(path,options)=>path.endsWith('/ready-correction')?originalRecoveryApi(path,options):mockRequest(path,options);
      qa.restoreRenewal=()=>{ensureLiveAccessToken=originalAccess;apiRequest=mockRequest;};
    },
    pendingCorrection(){return !!uncertainLiveMutation;}

  };
`;
const marker='      void bootApplication();';
assert.equal(source.split(marker).length,2);
const context=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'});
try{
  const page=await context.newPage(),errors=[],networkCommands=[];
  page.setDefaultTimeout(5500);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(['error','warning'].includes(m.type())&&!/Service Worker registration blocked/.test(m.text()))errors.push(m.text());});
  await page.route('**/*',route=>{
    const path=new URL(route.request().url()).pathname;
    if(path.endsWith('/ready-correction'))networkCommands.push(path);
    if(path==='/index.html')return route.fulfill({contentType:'text/html',body:source.replace(marker,hook)});
    return route.fulfill({status:200,body:'{}',contentType:'application/json'});
  });
  await page.goto('http://127.0.0.1/index.html');
  const action=a=>page.locator('[data-action="'+a+'"]').last(), mode=v=>page.evaluate(v=>window.qa.mode=v,v), calls=()=>page.evaluate(()=>window.qa.calls);
  const dialog=page.locator('#modal-root [role=dialog]'), close=async()=>{await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});};
  const setup=async(rooms=[room],scenario={})=>{
    await page.evaluate(([rooms,scenario])=>qa.setup(rooms,scenario),[rooms,scenario]);
    const more=page.locator('details.catalog-other:not([open]) > summary').first();
    if(await more.count())await more.click();
  };
  const begin=async()=>{await page.evaluate(id=>qa.open(id),room.id);await action('recovery-apply').waitFor();};
  const ack=async()=>{await page.locator('#recovery-earnings').check();await page.locator('#recovery-candles').check();};
  if(beforeMulti){
    for(const width of [390,1440]){
      await setup(catalog,{plans});await page.setViewportSize({width,height:900});
      await action('recovery-list').click();await action('recovery-select').waitFor();
      assert.match(await dialog.innerText(),/101호/);assert.match(await dialog.innerText(),/902호/);assert.doesNotMatch(await dialog.innerText(),/1203호/);
      if(assets)await page.screenshot({path:assets+'/room-recovery-multi-before-'+width+'.png'});
      await close();
    }
    console.log('PASS: 기존 이상 후보 전용 목록, 390/1440px.');
  }else if(before){
    await setup();
    for(const width of [390,1440]){
      await page.setViewportSize({width,height:900});await action('open-live-room-detail').click();
      await page.getByRole('heading',{name:'901호',exact:true}).waitFor();assert.equal(await action('recovery-room').count(),0);
      await action('live-room-operations').scrollIntoViewIfNeeded();
      if(assets)await page.screenshot({path:assets+'/room-recovery-before-'+width+'.png'});
      await setup();
    }
    console.log('PASS: 변경 전 상세 화면');
  }else{
  for(const width of [390,1440]){
    await setup();await page.setViewportSize({width,height:900});await action('open-live-room-detail').click();
    await page.locator('.detail-extra > summary').click();await action('recovery-room').scrollIntoViewIfNeeded();
    if(assets)await page.screenshot({path:assets+'/room-recovery-detail-'+width+'.png'});
    await action('recovery-room').click();await page.getByText('취소 대상 청소 1건').waitFor();await close();
  }
  for(const width of [360,390,768,1440]){
    await setup();await page.setViewportSize({width,height:900});
    await action('open-live-room-detail').click();
    await page.locator('.detail-extra > summary').click();await action('recovery-room').focus();await page.keyboard.press('Enter');
    await page.getByText('취소 대상 청소 1건').waitFor();
    assert(await action('recovery-apply').isDisabled());
    assert.match(await dialog.innerText(),/새 수당이 발생하지 않습니다/);
    await page.locator('#recovery-earnings').check();assert(await action('recovery-apply').isDisabled());
    await page.locator('#recovery-candles').check();assert(await action('recovery-apply').isEnabled());
    await page.keyboard.press('Tab');assert(await dialog.evaluate(el=>el.contains(document.activeElement)));
    assert(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1));
    assert(!JSON.stringify(await page.evaluate(()=>history.state)).includes('c'.repeat(64)));
    if(assets&&[390,1440].includes(width))await page.screenshot({path:assets+'/room-recovery-'+width+'.png'});
    await close();assert.equal((await calls()).filter(c=>c.path.endsWith('/ready-correction')).length,0);
  }
  for(const width of [360,390,768,1440]){
    const simple={...room,candleCount:0,roomWorkflow:{complete:true,stages:[]}};
    await setup([simple],{single:true,plans:{[room.id]:{unchanged:true,earnings:false,candles:0}}});
    await page.setViewportSize({width,height:850});
    await action('open-live-room-detail').click();
    await action('live-room-operations').click();
    await dialog.locator('[data-action="recovery-room"]:enabled').waitFor();
    if(assets&&width===390){
      await page.locator('#toast-region .toast').waitFor({state:'hidden'});
      await dialog.screenshot({path:assets+'/status-390.png'});
    }
    await dialog.locator('[data-action="recovery-room"]').click();
    await dialog.getByText('운영 서버에 바로 반영돼요.').waitFor();
    assert.match(await dialog.locator('.ready-transition').innerText(),/청소 필요/);
    if(assets&&width===390)await dialog.screenshot({path:assets+'/ready-390.png'});
    await action('recovery-apply').click();
    await dialog.waitFor({state:'hidden'});
    assert.equal((await calls()).filter(c=>c.path.endsWith('/ready-correction')).length,1);
    assert(!(await calls()).some(c=>c.path.endsWith('/recovery-candidates')));
    assert.equal(await page.locator('.room-detail-page').count(),1);
    assert.match(await page.locator('.room-detail-page').innerText(),/현재 상태\s+입실 가능/);
  }
  for(const width of [360,390,768,1440]){
    const simple={...room,pinSyncStatus:'unconfigured',candleCount:0,roomWorkflow:{complete:true,stages:[]}};
    await setup([simple],{correction:true});
    await page.setViewportSize({width,height:850});
    if(width===390){
      await page.locator('[data-action="live-pin-edit"]:visible').first().click();
      const digits=page.locator('#live-room-pin-digits');
      await digits.fill('000');
      assert(!(await digits.evaluate(el=>el.checkValidity())));
      for(const value of ['0012','01234','0123456789']){
        await digits.fill(value);assert(await digits.evaluate(el=>el.checkValidity()));
        assert.equal(await digits.inputValue(),value);
      }
      assert.equal(await digits.getAttribute('maxlength'),'10');
      await close();
    }
    if(width>=768)await action('open-live-room-detail').click();
    await page.locator('[data-action="live-room-operations"]:visible').last().click();
    await dialog.locator('[data-action="room-correction-open"]:enabled').click();
    const form=dialog.locator('#room-correction-at'),choice=dialog.locator('#room-correction-value');
    await form.waitFor();
    await choice.selectOption(width===360?'vacant':'occupied');
    await form.fill('2099-03-01T10:00');await action('room-correction-review').click();
    assert.equal(await action('room-correction-save').count(),0);
    await form.fill('2026-03-01T10:00');
    assert(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    if(assets&&width===390){
      await page.locator('#toast-region .toast').waitFor({state:'hidden'});
      await dialog.screenshot({path:assets+'/occupancy-390.png'});
    }
    await action('room-correction-review').click();
    await action('room-correction-edit').click();
    assert.equal(await form.inputValue(),'2026-03-01T10:00');
    await action('room-correction-review').click();
    const posts=async()=>(await calls()).filter(c=>c.path.endsWith('/occupancy-corrections'));
    assert.equal((await posts()).length,0);
    if(width===1440){
      await page.evaluate(()=>qa.changeSession());
      await action('room-correction-save').click();assert.equal((await posts()).length,0);
      await close();continue;
    }
    if(width===768)await mode('conflict');
    await action('room-correction-save').evaluate(b=>{b.click();b.click();});
    if(width===768){await action('room-correction-reload').waitFor();await close();}
    else await dialog.waitFor({state:'hidden'});
    const writes=await posts();assert.equal(writes.length,1);assert(writes[0].idempotencyKey);
    assert.deepEqual(writes[0].body,{reservationId:'80000000-0000-4000-8000-000000000022',occupied:width!==360,effectiveAt:'2026-03-01T10:00:00+09:00',expectedRoomVersion:room.stateVersion,reasonCode:'ADMIN_OCCUPANCY_CORRECTION'});
  }
  console.log('PASS occupancy confirmation, list/detail, KST, conflict, double click, session switch, 4–10 digit PIN');
  await setup();await mode('blocked');await page.evaluate(id=>qa.open(id),room.id);
  await action('recovery-reservations').waitFor();assert.equal(await action('recovery-apply').count(),0);await close();
  await mode('expired');await begin();await ack();await mode('ok');await action('recovery-apply').click();await page.getByText('확인 시간이 지났습니다.',{exact:false}).waitFor();
  assert(!(await page.locator('#recovery-earnings').isChecked()));assert(!(await calls()).some(c=>c.path.endsWith('/ready-correction')));
  await ack();await mode('conflict');await action('recovery-apply').click();await page.getByRole('alert').waitFor();
  assert.match(await dialog.innerText(),/다시 조회/);
  await mode('ok');await action('recovery-refresh').click();await ack();await mode('lost');await action('recovery-apply').click();await page.getByRole('button',{name:'처리 결과 확인',exact:true}).last().waitFor();
  await mode('ok');await action('recovery-apply').click();await dialog.waitFor({state:'hidden'});assert.equal(await page.locator('[data-recovery-room-selector]').count(),0);
  const all=await calls(),commits=all.filter(c=>c.path.endsWith('/ready-correction'));assert.equal(commits.length,3);
  assert.deepEqual(commits[1].body,commits[2].body);assert.equal(commits[1].idempotencyKey,commits[2].idempotencyKey);assert.notEqual(commits[0].idempotencyKey,commits[1].idempotencyKey);
  assert.match(commits[2].body.evaluatedAt,/\d{6}Z$/);assert.equal(Object.keys(commits[2].body).length,9);
  for(const endpoint of ['/v1/rooms','/v1/reservations','/v1/cleaning-history'])assert(all.slice(all.indexOf(commits[2])+1).some(c=>c.path.startsWith(endpoint)));
  await setup([room],{delayRead:true});await begin();await ack();await action('recovery-apply').click();
  await dialog.getByText(/변경은 서버에 저장됐지만/).waitFor();
  assert.equal(await action('recovery-apply').count(),0);
  await action('recovery-refresh').click();await dialog.waitFor({state:'hidden'});
  assert.equal((await calls()).filter(c=>c.path.endsWith('/ready-correction')).length,1);
  await setup();await mode('delay');await action('recovery-list').click();await page.waitForFunction(()=>typeof qa.resolve==='function');
  await page.goBack();await dialog.waitFor({state:'hidden'});await page.evaluate(()=>qa.resolve());assert.equal(await dialog.count(),0);
  for(const role of ['maid','developer']){
    await setup();await page.evaluate(role=>qa.role(role),role);
    await page.evaluate(id=>{qa.open(id);qa.open(null);},room.id);
    assert.equal((await calls()).length,0);assert.equal(await dialog.count(),0);
  }
  await verifyMultiRoomRecovery({page,dialog,setup,action,close,calls,assets,networkCommands});
  }
  assert.deepEqual(errors,[]);if(!before)console.log('PASS: 관리자 점검, 네 화면 너비, 키보드·닫기, 차단·만료·경합, 동일 키 재시도, 성공 후 재조회, 역할 가드');
}finally{await browser.close();}

async function verifyMultiRoomRecovery({page,dialog,setup,action,close,calls,assets,networkCommands}){
  const selector=dialog.locator('[data-recovery-room-selector]');
  const picks=dialog.locator('[data-recovery-room-check]'),allToggle=dialog.locator('button[data-recovery-toggle-all]');
  const pick=r=>dialog.locator('[data-recovery-room-check][value="'+r.id+'"]');
  const previewButton=action('recovery-preview-selected'),apply=action('recovery-batch-apply');
  const row=r=>dialog.locator('[data-recovery-batch-room="'+r.id+'"]');
  const ack=(r,kind)=>row(r).locator('[data-recovery-ack="'+kind+'"]');
  const readCommits=async()=>(await calls()).filter(c=>c.path.endsWith('/ready-correction'));
  const readPreviews=async()=>(await calls()).filter(c=>c.path.endsWith('/ready-correction/preview'));
  const roomIdOf=c=>c.path.split('/')[3];
  const changePlan=(r,patch)=>page.evaluate(([id,patch])=>Object.assign(qa.scenario.plans[id],patch),[r.id,patch]);
  const configure=()=>setup(catalog,{plans});
  const openList=async()=>{assert.equal((await action('recovery-list').textContent()).trim(),'객실 상태 초기화');await action('recovery-list').focus();await page.keyboard.press('Enter');await selector.waitFor();};
  const previewRooms=async(rooms)=>{
    await openList();
    for(const r of rooms)await pick(r).check();
    await previewButton.click();
    for(const r of rooms)await row(r).waitFor();
  };
  const status=(r,expected)=>page.waitForFunction(([id,expected])=>document.querySelector('[data-recovery-batch-room="'+id+'"]')?.dataset.recoveryStatus===expected,[r.id,expected]);
  const assertFits=async()=>assert(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1));
  const capture=async(name,width)=>{if(assets&&[390,1440].includes(width))await page.screenshot({path:assets+'/room-recovery-multi-'+name+'-'+width+'.png'});};
  const reviewedBodies=()=>page.evaluate(()=>qa.previewReceipts);
  const checkBody=(call,expected)=>{
    assert.equal(call.method,'POST');
    assert(call.idempotencyKey,'every confirmed room needs its own idempotency key');
    const p=expected[roomIdOf(call)];
    assert.deepEqual(call.body,{targetStatus:'READY',reasonCode:'ADMIN_ROOM_READY_CORRECTION',expectedRoomVersion:p.roomStateVersion,
      impactFingerprint:p.impactFingerprint,evaluatedAt:p.evaluatedAt,expiresAt:p.expiresAt,confirmed:true,
      acknowledgeNoNewEarnings:p.requiresEarningAcknowledgement,confirmPhysicalCandleRemoval:p.effects.candleCount>0});
  };

  await setup([]);await openList();await dialog.getByText('등록된 객실이 없습니다.').waitFor();
  assert(await allToggle.isDisabled());assert(await previewButton.isDisabled());await close();
  for(const source of ['catalog','candidates']){
    await setup(catalog,{plans,catalogError:source==='catalog'});
    if(source==='candidates')await page.evaluate(()=>qa.mode='error');
    await action('recovery-list').click();await dialog.getByRole('alert').waitFor();
    assert.equal(await picks.count(),0);assert.equal((await readPreviews()).length,0);
    await page.evaluate(()=>{qa.mode='ok';qa.scenario.catalogError=false;});
    await action('recovery-refresh').click();await selector.waitFor();assert.equal(await picks.count(),catalog.length);await close();
  }
  await configure();await page.evaluate(()=>qa.mode='empty');await openList();
  assert.equal(await picks.count(),catalog.length);assert.equal(await dialog.locator('[data-recovery-group="attention"]').count(),0);await close();
  for(const width of [360,390,768,1440]){
    await configure();await page.setViewportSize({width,height:900});await openList();
    assert.equal(await picks.count(),catalog.length);assert.match(await dialog.locator('[data-recovery-selection-count]').innerText(),/^0개 선택$/);
    assert(await previewButton.isDisabled());assert.equal(await picks.evaluateAll(el=>el.filter(c=>c.checked).length),0);
    const ids=group=>dialog.locator('[data-recovery-group="'+group+'"] [data-recovery-room-check]').evaluateAll(el=>el.map(c=>c.value));
    assert.deepEqual(await ids('attention'),[affected.id,blocked.id]);assert.deepEqual(await ids('ordinary'),[ordinary.id,unchanged.id,failed.id,large.id]);
    assert.deepEqual(await picks.evaluateAll(el=>el.map(c=>c.value)),[affected.id,blocked.id,ordinary.id,unchanged.id,failed.id,large.id]);
    const visibleLabel=async(r)=>pick(r).evaluate(el=>el.labels[0]?.textContent||'');
    assert.match(await visibleLabel(affected),/예약 가능 표시 · 실제 입실 차단/);assert.doesNotMatch(await visibleLabel(ordinary),/실제 입실 차단/);
    const discovery=await calls();assert(discovery.some(c=>c.path==='/v1/rooms'&&c.method==='GET'));
    assert(discovery.some(c=>c.path==='/v1/rooms/recovery-candidates'&&c.method==='GET'));
    assert(discovery.every(c=>c.method==='GET'));
    await pick(affected).focus();await page.keyboard.press('Space');assert(await pick(affected).isChecked());
    await assertFits();await capture('list',width);
    const search=dialog.locator('#recovery-room-search');
    await search.fill('nonexistent');await dialog.getByText('검색 결과가 없습니다.').waitFor();
    assert.equal(await dialog.locator('[data-recovery-selection-count]').textContent(),'1개 선택');
    await search.fill(ordinary.roomNumber);await pick(ordinary).waitFor();assert.equal(await dialog.locator('[data-recovery-room-check]:visible').count(),1);
    await allToggle.click();await search.fill('');
    assert.equal(await picks.evaluateAll(el=>el.filter(c=>c.checked).length),catalog.length);
    await allToggle.click();assert.equal(await picks.evaluateAll(el=>el.filter(c=>c.checked).length),0);
    assert(await previewButton.isDisabled());
    await allToggle.click();await previewButton.focus();await page.keyboard.press('Enter');
    for(const [r,expected] of [[affected,'ready'],[blocked,'blocked'],[large,'ready'],[failed,'preview-error'],[unchanged,'unchanged'],[ordinary,'ready']])await status(r,expected);
    assert.equal((await readCommits()).length,0);
    const previews=await readPreviews();assert.deepEqual(previews.map(roomIdOf).sort(),catalog.map(r=>r.id).sort());
    for(const c of previews){assert.equal(c.method,'POST');assert.deepEqual(c.body,{targetStatus:'READY',reasonCode:'ADMIN_ROOM_READY_CORRECTION'});}
    assert(await apply.isDisabled());assert.equal(await ack(blocked,'candles').count(),0);assert.equal(await ack(ordinary,'earnings').count(),0);
    await ack(affected,'earnings').check();assert(await apply.isDisabled());
    await ack(large,'candles').check();assert(await apply.isEnabled());await ack(affected,'earnings').uncheck();assert(await apply.isDisabled());
    await ack(affected,'earnings').check();await page.keyboard.press('Tab');
    assert(await dialog.evaluate(el=>el.contains(document.activeElement)));await assertFits();
    const historyState=JSON.stringify(await page.evaluate(()=>history.state));
    const receipts=await reviewedBodies();assert(!historyState.includes(receipts[affected.id].impactFingerprint));
    await row(affected).scrollIntoViewIfNeeded();await capture('preview',width);await close();assert.equal((await readCommits()).length,0);
  }

  const fullCatalog=Array.from({length:121},(_,index)=>({...room,id:'90000000-0000-4000-8000-'+String(index+1).padStart(12,'0'),roomNumber:String(index+201),stateVersion:index+2}));
  const noChanges=Object.fromEntries(fullCatalog.map(r=>[r.id,{unchanged:true,earnings:false,candles:0}]));
  await setup(fullCatalog,{plans:noChanges});await openList();assert.equal(await picks.count(),121);
  await allToggle.click();assert.equal(await dialog.locator('[data-recovery-selection-count]').textContent(),'121개 선택');
  await previewButton.click();await page.waitForFunction(()=>document.querySelectorAll('[data-recovery-status="unchanged"]').length===121);
  assert.equal((await readPreviews()).length,121);assert.equal(new Set((await readPreviews()).map(roomIdOf)).size,121);
  assert(!(await apply.count())||await apply.isDisabled());assert.equal((await readCommits()).length,0);await close();

  // A completed room must never be sent again. A server-side version conflict
  // stops commands to later rooms and requires fresh previews and acknowledgements.
  await configure();await previewRooms([affected,ordinary,large,blocked,unchanged,failed]);
  for(const r of [affected,ordinary,large])await status(r,'ready');
  const order=await dialog.locator('[data-recovery-status="ready"]').evaluateAll(el=>el.map(e=>e.dataset.recoveryBatchRoom));
  assert.equal(order.length,3);
  const [first,stale,last]=order.map(id=>catalog.find(r=>r.id===id));
  await changePlan(stale,{conflict:true});await ack(affected,'earnings').check();await ack(large,'candles').check();
  const initialReceipts=await reviewedBodies();
  await apply.evaluate(b=>{b.click();b.click();});await status(first,'saved');await status(stale,'stale');
  const partial=await readCommits();assert.deepEqual(partial.map(roomIdOf),[first.id,stale.id]);
  partial.forEach(c=>checkBody(c,initialReceipts));assert.notEqual(partial[0].idempotencyKey,partial[1].idempotencyKey);
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:900});await row(stale).scrollIntoViewIfNeeded();await assertFits();await capture('partial',width);
  }
  await changePlan(stale,{conflict:false});const previousCount=(await readPreviews()).length;
  await action('recovery-batch-review').click();await status(stale,'ready');await status(last,'ready');
  const repeated=(await readPreviews()).slice(previousCount);assert(repeated.some(c=>roomIdOf(c)===stale.id));
  assert(!repeated.some(c=>roomIdOf(c)===first.id));
  for(const r of [stale,last])for(const kind of ['earnings','candles']){
    const checkbox=ack(r,kind);if(await checkbox.count()){assert(!(await checkbox.isChecked()));await checkbox.check();}
  }
  const nextReceipts=await reviewedBodies();await apply.click();await status(stale,'saved');await status(last,'saved');
  const complete=await readCommits();assert.deepEqual(complete.slice(2).map(roomIdOf).sort(),[stale.id,last.id].sort());
  assert.notEqual(complete.findLast(c=>roomIdOf(c)===stale.id).idempotencyKey,partial[1].idempotencyKey);
  complete.slice(2).forEach(c=>checkBody(c,nextReceipts));
  assert(complete.every(c=>![blocked.id,failed.id,unchanged.id].includes(roomIdOf(c))));await close();

  // With an unknown response, only the explicitly retried original room may be replayed.
  await configure();await previewRooms([affected,ordinary]);await status(affected,'ready');await status(ordinary,'ready');
  const unknownOrder=await dialog.locator('[data-recovery-status="ready"]').evaluateAll(el=>el.map(e=>e.dataset.recoveryBatchRoom));
  const lost=catalog.find(r=>r.id===unknownOrder[0]);await changePlan(lost,{lost:true});
  await ack(affected,'earnings').check();await apply.click();await status(lost,'unknown');
  assert.equal((await readCommits()).length,1);await changePlan(lost,{lost:false});
  await action('recovery-batch-retry').click();await status(lost,'saved');
  const replay=await readCommits();assert.equal(replay.length,2);assert.deepEqual(replay[1],replay[0]);await close();

  await configure();await changePlan(ordinary,{expired:true});await previewRooms([ordinary]);
  await row(ordinary).waitFor();
  if(await apply.count()&&await apply.isEnabled())await apply.click();
  await status(ordinary,'stale');assert.equal((await readCommits()).length,0);await close();

  await configure();await changePlan(ordinary,{failed:true});await previewRooms([ordinary]);await status(ordinary,'ready');
  await apply.click();await status(ordinary,'failed');assert.equal((await readCommits()).length,1);
  assert.equal(await action('recovery-batch-retry').count(),0);await close();

  // Closing an outstanding preview must not reopen it when its response arrives.
  await configure();await changePlan(ordinary,{holdPreview:true});await openList();await pick(ordinary).check();await previewButton.click();
  await page.waitForFunction(()=>typeof qa.resolve==='function');await page.goBack();await dialog.waitFor({state:'hidden'});
  await page.evaluate(()=>qa.resolve());await page.waitForTimeout(60);assert.equal(await dialog.count(),0);assert.equal((await readCommits()).length,0);

  // Keep the real request/serialization path, delaying only the token lookup.
  // Dismissing confirmation during renewal must prevent even the first network write.
  await configure();await previewRooms([ordinary]);await status(ordinary,'ready');
  await page.evaluate(()=>qa.holdAccessRenewal());await apply.click();await page.waitForFunction(()=>typeof qa.finishRenewal==='function');
  await close();await page.evaluate(()=>qa.finishRenewal());await page.waitForTimeout(75);
  assert.deepEqual(networkCommands,[]);assert.equal(await page.evaluate(()=>qa.pendingCorrection()),false);
  await page.evaluate(()=>qa.restoreRenewal());

  // Only the command already in flight may finish after the session changes.
  await configure();await previewRooms([affected,ordinary]);await status(affected,'ready');await status(ordinary,'ready');
  const beforeSwitch=await dialog.locator('[data-recovery-status="ready"]').evaluateAll(el=>el.map(e=>e.dataset.recoveryBatchRoom));
  const held=catalog.find(r=>r.id===beforeSwitch[0]);await changePlan(held,{holdApply:true});
  await ack(affected,'earnings').check();await apply.click();await page.waitForFunction(()=>typeof qa.resolve==='function');
  await page.evaluate(()=>{qa.changeSession();qa.resolve();});await page.waitForTimeout(75);
  assert.deepEqual((await readCommits()).map(roomIdOf),[held.id]);
  console.log('PASS: catalog and anomaly order, search, select all/none, read-only previews, cancellation, room-specific acknowledgements, partial results, stale re-review, same-key replay, session guard, four viewport widths.');
}
