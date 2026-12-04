import assert from 'node:assert/strict';
import {readFile, mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';

const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_CHROMIUM||undefined,args:['--no-sandbox']});
const before=process.env.RMS_QA_BASE_REF;
const source=before?execFileSync('git',['show',before+':WIREFRAME/index.html'],{encoding:'utf8',maxBuffer:8*1024*1024}):await readFile('WIREFRAME/index.html','utf8');
const assets=process.env.RMS_QA_OUTPUT;
if(assets)await mkdir(assets,{recursive:true});
const room={id:'80000000-0000-4000-8000-000000000001',roomNumber:'901',roomTypeCode:'standard',roomTypeName:'스탠다드',elevatorZone:'A',stateVersion:3,dataStatus:'verified',cleaningRequired:true,candleCount:2,reasonCodes:[],readinessReasonCodes:['CLEANING_REQUIRED'],primaryDisplayStatus:'READY',detailConditionCodes:[],occupied:false,allocationReady:false};
const hook=`
  window.qa={
    mode:'ok', calls:[], setup(room){
      LIVE_RUNTIME.authGeneration++;rawCloseModal();LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
      LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'https://example.invalid/functions/v1/api',supabaseUrl:'https://example.invalid',supabasePublishableKey:'sb_publishable_abcdefghijklmnopqrstuvwxyz1234',featureFlags:{optionalCleaningWorkflow:true}});
      state.remote=initialRemoteState();state.role='admin';state.liveView='rooms';liveRoomDetail=null;
      const date=liveKstIsoDate();state.remote.operationalDate=date;state.selectedDate=date;
      state.remote.auth={...state.remote.auth,status:'authenticated',user:{id:'test-admin',profileId:'test-admin',role:'admin',displayName:'데모 관리자',status:'active',mustChangePassword:false},session:{accessToken:'fixture',expiresAt:Date.now()+3600000}};
      for(const key of ['rooms','accounts','roomTypes','reservations','notifications','availability','complaints','payroll','cleaningHistory'])Object.assign(state.remote[key],{status:'ready',lastSuccessAt:new Date().toISOString()});
      state.remote.rooms.items=[room];state.remote.roomProjection={date,status:'ready',items:[room],lastSuccessAt:new Date().toISOString()};cleaningState().status='ready';syncAuthState(state);
      apiRequest=async(path,options={})=>{
        const {mode}=qa;qa.calls.push({path,...options});
        if(path.endsWith('/recovery-candidates')){
          if(mode==='delay')await new Promise(resolve=>qa.resolve=resolve);
          if(mode==='error')throw new ApiRequestError('synthetic error',{status:503});
          return {data:{evaluatedAt:new Date().toISOString(),candidates:mode==='empty'?[]:[{roomId:room.id,roomNumber:room.roomNumber,displayStatus:'READY',readinessStatus:'CHECKIN_BLOCKED',reasonCodes:['CLEANING_REQUIRED'],recommendedAction:'PREVIEW_READY_CORRECTION'}]}};
        }
        if(path.endsWith('/ready-correction/preview')){
          const at=Date.now()-(mode==='expired'?360000:0);
          return {data:{preview:{roomId:room.id,targetStatus:'READY',roomStateVersion:3,canApply:mode!=='blocked',blockingReasons:mode==='blocked'?['RESERVATION_CURRENT']:[],requiresConfirmation:true,
            requiresEarningAcknowledgement:true,effects:{cleaningTargets:[{cleaningTargetId:'target',assignmentId:'assignment',attemptId:'attempt',attemptStatus:'field_completed',fieldCompleted:true,hasSubmission:false}],operationBlockIds:['block'],roomIssueIds:['issue'],candleCount:2,displayStatusOverride:'READY'},
            warnings:['CANCEL_WITHOUT_NEW_EARNINGS','PHYSICAL_CANDLE_REMOVAL_REQUIRED'],impactFingerprint:'c'.repeat(64),
            evaluatedAt:new Date(at).toISOString().replace('Z','123Z'),expiresAt:new Date(at+300000).toISOString().replace('Z','456Z')}}};
        }
        if(path.endsWith('/ready-correction')){
          if(mode==='conflict')throw new ApiRequestError('race',{status:409,code:'ROOM_READY_PREVIEW_STALE'});
          if(mode==='lost')throw new ApiRequestError('lost',{timeout:true});
          qa.mode='empty';
          return {data:{correction:{roomId:room.id,targetStatus:'READY',roomStateVersion:4,recordedAt:new Date().toISOString(),cancelledCleaningTargetIds:['target'],releasedOperationBlockIds:[],resolvedRoomIssueIds:[],candlesCleared:true}}};
        }
        if(path==='/v1/rooms'||path.startsWith('/v1/rooms?'))return {data:{rooms:[room],serviceDate:date}};
        if(path==='/v1/rooms/'+room.id)return {data:{room}};
        return {data:{operations:[],blocks:[],issues:[],items:[],assignments:[],reservations:[],inspections:[],changeRequests:[],nextCursor:null}};
      };
      render();
    }, role(role){state.remote.auth.user.role=role;}, changeSession(){LIVE_RUNTIME.authGeneration++;},
    open(id){openReadyRecovery(id,'901',document.activeElement);}
  };
`;
const marker='      void bootApplication();';
assert.equal(source.split(marker).length,2);
const context=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'});
try{
  const page=await context.newPage(),errors=[];
  page.setDefaultTimeout(5500);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(['error','warning'].includes(m.type())&&!/Service Worker registration blocked/.test(m.text()))errors.push(m.text());});
  await page.route('**/*',route=>{
    if(new URL(route.request().url()).pathname==='/index.html')return route.fulfill({contentType:'text/html',body:source.replace(marker,hook)});
    return route.fulfill({status:200,body:'{}',contentType:'application/json'});
  });
  await page.goto('http://127.0.0.1/index.html');
  const action=a=>page.locator('[data-action="'+a+'"]').last(), mode=v=>page.evaluate(v=>window.qa.mode=v,v), calls=()=>page.evaluate(()=>window.qa.calls);
  const dialog=page.getByRole('dialog'), close=async()=>{await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});};
  const setup=async()=>{await page.evaluate(r=>{qa.mode='ok';qa.calls=[];qa.setup(r);},room);};
  const begin=async()=>{await action('recovery-list').click();await action('recovery-select').click();await action('recovery-apply').waitFor();};
  const ack=async()=>{await page.locator('#recovery-earnings').check();await page.locator('#recovery-candles').check();};
  if(before){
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
    await action('recovery-room').scrollIntoViewIfNeeded();
    if(assets)await page.screenshot({path:assets+'/room-recovery-detail-'+width+'.png'});
    await action('recovery-room').click();await page.getByText('취소 대상 청소 1건').waitFor();await close();
  }
  for(const width of [360,390,768,1440]){
    await setup();await page.setViewportSize({width,height:900});
    const listButton=page.getByRole('button',{name:'복구 대상 객실 보기',exact:true});
    await listButton.focus();await page.keyboard.press('Enter');await action('recovery-select').waitFor();
    await dialog.getByRole('heading',{name:'복구 대상 객실',exact:true}).waitFor();
    assert.deepEqual((await calls()).map(c=>[c.method||'GET',c.path]),[['GET','/v1/rooms/recovery-candidates']]);
    assert.match(await dialog.innerText(),/901호/);
    await action('recovery-select').click();await page.getByText('취소 대상 청소 1건').waitFor();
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
  await setup();await mode('error');await action('recovery-list').click();await page.getByRole('alert').waitFor();
  assert(!(await dialog.innerText()).includes('복구 대상 객실이 없습니다'));
  await mode('empty');await action('recovery-refresh').click();await page.getByText('복구 대상 객실이 없습니다.').waitFor();await close();
  await mode('blocked');await action('recovery-list').click();await action('recovery-select').click();await action('recovery-reservations').waitFor();assert.equal(await action('recovery-apply').count(),0);await close();
  await mode('expired');await begin();await ack();await mode('ok');await action('recovery-apply').click();await page.getByText('확인 시간이 지났습니다.',{exact:false}).waitFor();
  assert(!(await page.locator('#recovery-earnings').isChecked()));assert(!(await calls()).some(c=>c.path.endsWith('/ready-correction')));
  await ack();await mode('conflict');await action('recovery-apply').click();await page.getByRole('alert').waitFor();
  assert.match(await dialog.innerText(),/다시 조회/);
  await mode('ok');await action('recovery-refresh').click();await ack();await mode('lost');await action('recovery-apply').click();await page.getByRole('button',{name:'같은 요청 결과 확인',exact:true}).last().waitFor();
  await mode('ok');await action('recovery-apply').click();await page.getByText('객실 복구를 완료했습니다.').waitFor();await page.getByText('복구 대상 객실이 없습니다.').waitFor();
  const all=await calls(),commits=all.filter(c=>c.path.endsWith('/ready-correction'));assert.equal(commits.length,3);
  assert.deepEqual(commits[1].body,commits[2].body);assert.equal(commits[1].idempotencyKey,commits[2].idempotencyKey);assert.notEqual(commits[0].idempotencyKey,commits[1].idempotencyKey);
  assert.match(commits[2].body.evaluatedAt,/\d{6}Z$/);assert.equal(Object.keys(commits[2].body).length,9);
  for(const endpoint of ['/v1/rooms','/v1/reservations','/v1/cleaning-history','/v1/rooms/recovery-candidates'])assert(all.slice(all.indexOf(commits[2])+1).some(c=>c.path.startsWith(endpoint)));
  await close();await setup();await mode('delay');await action('recovery-list').click();await page.waitForFunction(()=>typeof qa.resolve==='function');
  await page.goBack();await dialog.waitFor({state:'hidden'});await page.evaluate(()=>qa.resolve());assert.equal(await dialog.count(),0);
  await setup();await page.evaluate(()=>qa.role('maid'));await page.evaluate(id=>qa.open(id),room.id);assert.equal((await calls()).length,0);
  }
  assert.deepEqual(errors,[]);if(!before)console.log('PASS: 관리자 점검, 네 화면 너비, 키보드·닫기, 차단·만료·경합, 동일 키 재시도, 성공 후 재조회, 역할 가드');
}finally{await browser.close();}
