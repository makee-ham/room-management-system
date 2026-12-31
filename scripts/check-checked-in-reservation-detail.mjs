#!/usr/bin/env node
// Focused regression: execute the actual inline reservation functions against synthetic API/DOM fixtures.
// No browser or production API is used; guest names exist only in fixture memory.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {randomUUID} from 'node:crypto';
import {resolve} from 'node:path';
import vm from 'node:vm';

const html=readFileSync(resolve('WIREFRAME/index.html'),'utf8');
function declaration(name){
  const match=new RegExp('^      (?:async )?function '+name+'\\(','m').exec(html);assert(match,'Missing '+name);
  const rest=html.slice(match.index),next=/\n      (?:async function |function |const |let |class |document\.|Object\.assign|customElements\.)/.exec(rest);
  return next?rest.slice(0,next.index):rest;
}
const names=['extensionPayload','extensionControls','liveReservationHasActuals','loadLiveReservationDetail','liveReservationIsCheckedIn','liveReservationEditContext','liveCheckedInReservationEdit','loadLiveReservationEditor','liveReservationBookabilityKey','cachedLiveReservationBookability','clearLiveReservationBookabilityCache','loadLiveReservationBookability','openLiveReservationDetail','syncLiveReservationRoomUi','liveReservationPreviewInput','refreshLiveReservationRoomSelection','scheduleLiveReservationRoomSelection','liveReservationPayload','submitLiveReservationUpdate','runLiveReservationMutation','showLiveReservationMutationError'];
const rootId='30000000-0000-4000-8000-000000000637',movedId='30000000-0000-4000-8000-000000000638',reservationId='40000000-0000-4000-8000-000000000637';
const initial={id:reservationId,roomId:rootId,reservationType:'standard',checkInAt:'2026-12-09T07:00:00.000Z',checkOutAt:'2026-12-10T02:00:00Z',guestCount:2,status:'active',version:7,actualCheckInAt:'2026-12-09T22:42:00Z',actualCheckoutAt:null,cancelledAt:null};
const error=(status,code)=>Object.assign(new Error(code),{status,code,requestId:'qa-synthetic-request'});
const plain=value=>JSON.parse(JSON.stringify(value));
function harness({record={},cached=null,previewFailure=null,detailFailure=null,patchFailure=null}={}){
  let server={...initial,...record},modal=null,lastReservation=null,nextPatchFailure=patchFailure;
  const events=[],elements=new Map(),rooms=[{id:rootId,roomNumber:'637',roomTypeCode:'standard',roomTypeName:'스탠다드',stateVersion:12},{id:movedId,roomNumber:'638',roomTypeCode:'standard',roomTypeName:'스탠다드',stateVersion:21}];
  function element(value='',dataset={}){return {value,dataset,disabled:false,readOnly:false,isConnected:true,innerHTML:'',textContent:'',setAttribute(name,value){this[name]=value;},focus(){events.push(['focus']);},replaceChildren(){this.innerHTML='';},querySelector(){return element();}};}
  function makeForm(reservation){
    const form=element('',{reservationId:reservation.id});form.reportValidity=()=>true;form.querySelectorAll=()=>[...elements.values()].filter(el=>el!==form);
    elements.set('live-reservation-form',form);elements.set('live-reservation-room',element(reservation.roomId,{mode:'edit',stateVersion:'12'}));elements.set('live-reservation-guests',element(String(reservation.guestCount)));elements.set('live-reservation-guest-name',element('합성 고객 · 데모'));elements.set('live-reservation-checkin',element('2026-12-09T16:00'));elements.set('live-reservation-checkout',element(reservation.checkOutAt?'2026-12-10T11:00':''));elements.set('live-reservation-long-stay',{...element(),checked:reservation.reservationType==='long_stay'});elements.set('live-reservation-room-state',element());elements.set('live-reservation-submit-error',element());elements.set('confirm',element());elements.set('summary',element());return form;
  }
  const slice={items:[{...(cached||initial)}],calendarItems:[],calendarCache:new Map(),detailCache:new Map(cached?[[reservationId,{reservation:{...cached,guestName:'합성 고객 · 데모'},cachedAt:Date.now()}]]:[]),bookabilityCache:new Map(),bookabilityPreview:null,bookabilityStatus:'idle'};
  const context={Date,URL,Number,Map,WeakMap,Object,JSON,Promise,crypto:{randomUUID},LIVE_RUNTIME:{authGeneration:1},LIVE_RESERVATION_DETAIL_CACHE_MS:30000,LIVE_BOOKABILITY_CACHE_MS:10000,LIVE_ROOM_TYPE_LABELS:{standard:'스탠다드'},state:{remote:{auth:{user:{role:'admin'}},reservations:slice}},document:{activeElement:null,getElementById:id=>elements.get(id)||null,querySelector:selector=>selector==='#modal-root .modal'?modal:selector==='[data-stay-summary]'?elements.get('summary'):selector.includes('submit-live-reservation-')?elements.get('confirm')||null:null},liveRoleAllowed:role=>role==='admin',showModal:config=>{modal={};elements.clear();events.push(['modal',config.title]);},replaceModal:config=>{modal={};events.push(['render',config]);if(config.body.includes('fixture-reservation-form'))makeForm(lastReservation);},loadLiveReservationDetail:null,coalesceLiveLoad:(_key,loader)=>loader(),ApiRequestError:class extends Error{constructor(message,data){super(message);Object.assign(this,data);}},upsertLiveReservation:reservation=>{const i=slice.items.findIndex(item=>item.id===reservation.id);if(i<0)slice.items.push({...reservation});else slice.items[i]={...reservation};},removeLiveReservation:id=>{slice.items=slice.items.filter(item=>item.id!==id);slice.detailCache.delete(id);},liveReservationById:id=>slice.items.find(item=>item.id===id),ensureLiveRoomGuestPolicy:async()=>{},liveRoomById:id=>rooms.find(room=>room.id===id),liveRoomGuestPolicy:()=>({available:true,base:2,max:4}),liveReservationCanCancel:reservation=>reservation.actualCheckInAt===null&&reservation.actualCheckoutAt===null,liveRoomLabel:id=>rooms.find(room=>room.id===id)?.roomNumber+'호',liveReservationStatusLabel:status=>status,liveKstDateTimeLabel:value=>value,liveReservationForm:({reservation})=>{lastReservation=reservation;return '<form data-fixture-reservation-form></form>';},syncLiveReservationGuestUi:()=>{},liveRoomSelectOptions:id=>'<option value="'+id+'">합성 객실</option>',liveReservationRoomStateMarkup:(_room,{error,checking,candidate}={})=>error?'ERROR '+error.code:checking?'CHECKING':candidate?'BOOKABLE':'NO PREVIEW',liveBookabilityCandidate:(roomId,preview=slice.bookabilityPreview)=>preview?.candidates?.find(item=>item.roomId===roomId)||null,liveBookabilityReasonText:()=> '일정 겹침',button:(label,action)=>action,esc:value=>String(value??''),apiErrorCopy:e=>e.code,liveKstInputToIso:value=>value?value+':00+09:00':'',liveStaySummary:()=> '합성 일정',clearTimeout:()=>{},setTimeout:()=>{events.push(['timer']);return 1;},toast:(...args)=>events.push(['toast',...args]),requestAnimationFrame:callback=>callback(),cleaningWorkflowEnabled:()=>false,refreshCleaningConflict:async()=>{},refreshLiveReservationRooms:async()=>rooms,liveAccountMutationButtonDisabled:value=>{const confirm=elements.get('confirm');if(confirm)confirm.disabled=value;},renderLiveSurface:()=>true,render:()=>{},closeModal:()=>{for(const el of elements.values())el.isConnected=false;elements.clear();modal=null;events.push(['closed']);},scheduleLiveReservationRevalidation:()=>events.push(['revalidate'])};
  context.apiRequest=async(path,options={})=>{
    if(path==='/v1/reservations/'+reservationId){events.push(['GET',path]);if(detailFailure)throw detailFailure;return {data:{reservation:{...server,guestName:'합성 고객 · 데모'}}};}
    assert.equal(path,'/v1/reservations/bookability/preview');assert.equal(options.method,'POST');events.push(['preview',plain(options.body)]);if(previewFailure)throw previewFailure;if(server.actualCheckInAt)throw error(409,'EXCLUDE_RESERVATION_NOT_ELIGIBLE');return {data:{preview:{...options.body,candidates:rooms.map(room=>({roomId:room.id,roomStateVersion:room.stateVersion,intervalBookable:true,checkInReady:true,reasonCodes:[]}))}}};
  };
  context.mutationApiRequest=async(path,options)=>{events.push(['PATCH',path,plain(options.body)]);assert.equal(options.method,'PATCH');if(nextPatchFailure){const failure=nextPatchFailure;nextPatchFailure=null;if(failure.code==='STALE_VERSION')server={...server,version:server.version+1};throw failure;}assert.equal(options.body.expectedVersion,server.version);if(server.actualCheckInAt){assert.equal(options.body.checkInAt,server.checkInAt);assert.equal(options.body.roomId,server.roomId);}server={...server,...options.body,version:server.version+1};delete server.guestName;return {data:{reservation:{...server}},requestId:'qa-patch'};};
  vm.createContext(context);
  vm.runInContext(['liveReservationRecordsById','liveQuickNightDate','liveReservationFormType','liveReservationFormInterval','liveReservationIntervalError','liveReservationScheduleMarkup','liveReservationPeriod','liveReservationMeta','liveQuickReservationNights','liveDayUseLabel','durationLabel'].map(declaration).join('\n'),context);
  vm.runInContext('const LIVE_RESERVATION_EDIT_CONTEXTS=new WeakMap();let liveReservationBookabilityRequestSequence=0,liveReservationPreviewTimer=0;\n'+names.map(declaration).join('\n'),context);
  return {context,events,elements,slice,open:()=>context.openLiveReservationDetail(reservationId),server:()=>server};
}
const passed=[];
{
  const record={...initial,status:'checked_out',actualCheckoutAt:initial.checkOutAt};
  for(const mode of ['ok','conflict','malformed','assignment-failure','switched']){
    const h=harness({record}),c=h.context;
    const date='2099-01-02',button={dataset:{id:reservationId,version:'7'},isConnected:true};
    await h.open();
    h.elements.set('extend-stay-time',{value:date+'T01:00'});
    h.elements.set('extend-stay-confirm',{checked:true});
    const errorBox={};h.elements.set('extend-stay-error',errorBox);
    const home=c.state.remote.homeAssignments={};
    let writes=0;
    Object.assign(c,{
      uncertainLiveMutation:null,invalidateLiveCleaningReadModels(){},
      cleaningState:()=>({serviceDate:'2099-01-01'}),liveOperationalDate:()=> '2099-01-01',addIsoDays:()=>date,
      liveKstDateFromTimestamp:v=>v.slice(0,10),liveRoomReadScope:()=>1,currentRoomScope:()=>true,
      readAssignmentList:async day=>{
        assert.equal(day,date);
        if(mode==='assignment-failure')throw error(503,'UNAVAILABLE');
        if(mode==='switched')c.LIVE_RUNTIME.authGeneration++;
        return {data:{assignments:[{isCurrent:false},{isCurrent:true,instructionMemo:'합성 메모',maidProfileId:'demo'}]}};
      },
      mutationApiRequest:async(path,o)=>{
        writes++;assert.equal(path,'/v1/reservations/'+reservationId);assert.equal(o.method,'PATCH');assert(o.canSend());
        assert.deepEqual(plain(o.body),{roomId:rootId,checkInAt:initial.checkInAt,guestCount:2,reservationType:'standard',checkOutAt:date+'T01:00:00+09:00',expectedVersion:7,reasonCode:'ADMIN_RESERVATION_UPDATED'});
        if(mode==='conflict')throw error(409,'RESERVATION_EXTENSION_REPLAN_REQUIRED');
        o.validateResult({reservation:{...initial,version:8,checkOutAt:o.body.checkOutAt,...(mode==='malformed'?{actualCheckoutAt:initial.checkOutAt}:{})}});
      }
    });
    vm.runInContext(['extendStay','refreshExtendedStay'].map(declaration).join('\n'),c);
    await Promise.all([c.extendStay(button),c.extendStay(button)]);
    assert.equal(writes,1);assert.equal(h.events.filter(e=>e[0]==='GET').length,2);
    if(mode==='malformed'){assert.equal(errorBox.textContent,'INVALID_RESPONSE');assert(!h.events.some(e=>e[0]==='closed'));continue;}
    if(mode==='conflict')assert.equal(errorBox.textContent,'RESERVATION_EXTENSION_REPLAN_REQUIRED');
    assert.equal(h.events.filter(e=>e[0]==='revalidate').length,1);
    if(mode==='switched')assert.deepEqual(home,{});
    else if(mode==='assignment-failure'){assert.equal(home.status,'error');assert(h.events.some(e=>e[0]==='toast'&&e[2]==='error'));}
    else{assert.equal(home.date,date);assert.equal(home.items.length,1);assert.equal(home.items[0].instructionMemo,'합성 메모');}
  }
  passed.push('자동 퇴실 숙박 연장: 최신 예약 확인, 중복 방지, 잘못된 응답 거부, 충돌·익일 배정 갱신, 조회 실패와 계정 변경');
}

{
  const h=harness();await h.open();assert.equal(h.events.filter(e=>e[0]==='GET').length,1);assert.equal(h.events.filter(e=>e[0]==='preview').length,0);assert(h.events.find(e=>e[0]==='render')[1].title.includes('예약 수정'));assert.equal(h.elements.get('confirm').disabled,false);assert.equal(h.context.liveReservationEditContext().guestName,undefined);
  h.elements.get('live-reservation-checkin').value='2026-12-10T07:42';h.elements.get('live-reservation-room').value=movedId;h.elements.get('live-reservation-long-stay').checked=true;h.elements.get('live-reservation-guests').value='3';h.elements.get('live-reservation-checkout').value='2026-12-10T12:00';h.context.scheduleLiveReservationRoomSelection();await h.context.refreshLiveReservationRoomSelection();assert.equal(h.events.filter(e=>e[0]==='timer'||e[0]==='preview').length,0);assert.equal(h.context.liveReservationPreviewInput(),null);
  await h.context.submitLiveReservationUpdate(reservationId,7);const patch=h.events.find(e=>e[0]==='PATCH')[2];assert.equal(patch.checkInAt,initial.checkInAt);assert.equal(patch.roomId,rootId);assert.equal(patch.reservationType,'standard');assert.equal(patch.checkOutAt,'2026-12-10T12:00:00+09:00');assert.equal(patch.guestCount,3);assert.equal(patch.expectedVersion,7);assert.equal(Object.hasOwn(patch,'expectedRoomVersion'),false);assert.equal(h.events.filter(e=>e[0]==='PATCH').length,1);assert(h.events.some(e=>e[0]==='closed'));passed.push('637 입실 후 상세·입력·PATCH: 원래 체크인/현재 객실/유형/CAS 유지, preview 0회');
}
{
  const record={roomId:movedId,checkInAt:'2026-12-09T07:00:00.123456Z',reservationType:'long_stay',checkOutAt:null},h=harness({record});await h.open();h.elements.get('live-reservation-checkout').value='2026-12-15T11:00';await h.context.submitLiveReservationUpdate(reservationId,7);const patch=h.events.find(e=>e[0]==='PATCH')[2];assert.equal(patch.roomId,movedId);assert.equal(patch.checkInAt,record.checkInAt);assert.equal(patch.reservationType,'long_stay');assert.equal(patch.checkOutAt,'2026-12-15T11:00:00+09:00');passed.push('이동 후 장기 투숙: 상세의 현재 객실과 정밀 체크인 보존, 종료일 확정');
}
{
  const h=harness({record:{actualCheckInAt:null}});await h.open();assert.equal(h.events.filter(e=>e[0]==='preview').length,1);assert.equal(h.events.find(e=>e[0]==='preview')[1].excludeReservationId,reservationId);await h.context.submitLiveReservationUpdate(reservationId,7);assert.equal(h.events.filter(e=>e[0]==='preview').length,2);assert.equal(h.events.filter(e=>e[0]==='PATCH').length,1);passed.push('입실 전: 상세와 저장에서 기존 예약 가능성 확인 유지');
}
{
  const h=harness({cached:{...initial,version:6,actualCheckInAt:null}});await h.open();assert.equal(h.events.filter(e=>e[0]==='preview').length,1);assert.equal(h.events.filter(e=>e[0]==='GET').length,1);assert.equal(h.context.liveReservationEditContext().version,7);assert.equal(h.elements.get('confirm').disabled,false);passed.push('입실 전 캐시→서버 입실 후: 정확한 exclude 오류에서 상세 재조회 1회');
}
{
  const h=harness({cached:{...initial,version:6,actualCheckInAt:null},record:{status:'checked_out',actualCheckoutAt:'2026-12-10T01:00:00Z'}});await h.open();assert.equal(h.events.filter(e=>e[0]==='GET').length,1);assert(h.events.find(e=>e[0]==='render')[1].subtitle.includes('종료된 예약'));assert.equal(h.elements.has('confirm'),false);assert.match(h.events.find(e=>e[0]==='render')[1].body,/extend-stay-confirm/);passed.push('preview 도중 종료된 예약: 최신 읽기 전용 상세');
}
{
  const h=harness({cached:{...initial,version:6,actualCheckInAt:null}});
  h.slice.items=[{...initial}];
  await h.open();
  assert.equal(h.events.filter(e=>e[0]==='preview').length,0);
  assert.equal(h.events.filter(e=>e[0]==='GET').length,1);
  assert.equal(h.context.liveReservationEditContext().version,7);
  passed.push('목록에 새 입실 기록이 있으면 입실 전 상세 캐시를 사용하지 않음');
}
for(const failure of [error(503,'PREVIEW_UNAVAILABLE'),error(409,'STALE_VERSION'),error(409,'EXCLUDE_RESERVATION_NOT_ELIGIBLE')]){
  const h=harness({record:{actualCheckInAt:null},previewFailure:failure});await h.open();assert(h.events.find(e=>e[0]==='render')[1].title.includes('예약 수정'));assert.equal(h.elements.get('confirm').disabled,true);assert(h.elements.get('live-reservation-room-state').innerHTML.includes(failure.code));assert.equal(h.events.filter(e=>e[0]==='GET').length,failure.code==='EXCLUDE_RESERVATION_NOT_ELIGIBLE'?2:1);assert.equal(h.events.filter(e=>e[0]==='PATCH').length,0);
}
passed.push('preview 503/일반409/지속 exclude409: 상세 보존, 저장 차단, 재조회 범위 제한');
{
  const h=harness({detailFailure:error(503,'RESERVATION_PII_DECRYPT_FAILED')});await h.open();assert.equal(h.events.find(e=>e[0]==='render')[1].title,'예약 상세 조회 실패');assert.equal(h.elements.size,0);assert.equal(h.events.filter(e=>e[0]==='preview').length,0);passed.push('민감정보 상세 GET 실패: 목록값이나 고객명 대체 없이 차단');
}
{
  const h=harness({patchFailure:error(409,'STALE_VERSION')});await h.open();h.elements.get('live-reservation-checkout').value='2026-12-11T11:00';await h.context.submitLiveReservationUpdate(reservationId,7);assert.equal(h.events.filter(e=>e[0]==='PATCH').length,1);assert.equal(h.context.liveReservationEditContext().version,7);assert.equal(h.elements.get('live-reservation-checkout').value,'2026-12-11T11:00');assert.equal(h.slice.detailCache.has(reservationId),false);assert.equal(h.slice.bookabilityPreview,null);assert(h.elements.get('live-reservation-submit-error').innerHTML.includes('STALE_VERSION'));assert.equal(h.events.some(e=>e[0]==='closed'),false);await h.open();assert.equal(h.events.filter(e=>e[0]==='GET').length,2);assert.equal(h.context.liveReservationEditContext().version,8);assert.equal(h.events.filter(e=>e[0]==='PATCH').length,1);passed.push('실제 PATCH409: 입력·원 버전 유지, 재시도 없음, 재진입만 최신 GET');
}
{
  const h=harness({patchFailure:error(409,'RESERVATION_OVERLAP')});await h.open();await h.context.submitLiveReservationUpdate(reservationId,7);assert(h.elements.get('live-reservation-submit-error').innerHTML.includes('퇴실 일시'));assert.equal(h.events.filter(e=>e[0]==='PATCH').length,1);assert.equal(h.events.some(e=>e[0]==='closed'),false);passed.push('실제 일정 겹침: 오류 유지, 퇴실 일시 수정 안내, 성공 처리 없음');
}
{
  const h=harness();await h.open();await h.context.submitLiveReservationUpdate(reservationId,8);assert.equal(h.events.filter(e=>e[0]==='PATCH').length,0);h.context.LIVE_RUNTIME.authGeneration++;assert.equal(h.context.liveCheckedInReservationEdit(),null);passed.push('다른 폼 버전/인증 세대에서는 투숙 중 수정 권한 재사용 금지');
}
{
  const h=harness(),c=h.context;
  Object.assign(c,{liveOperationalDate:()=> '2026-12-10',liveIsoToInput:value=>value?new Date(Date.parse(value)+9*3600000).toISOString().slice(0,16):'',addIsoDays:()=> '2026-12-11',liveReservationAvailableRooms:()=>[c.liveRoomById(rootId)],liveReservationsForRoom:()=>[]});
  vm.runInContext(declaration('liveReservationForm'),c);
  const occupied=c.liveReservationForm({reservation:{...initial,guestName:'합성 고객 · 데모'}}),future=c.liveReservationForm({reservation:{...initial,actualCheckInAt:null}});
  const checkin=occupied.match(/<input id="live-reservation-checkin"[^>]*>/)[0],type=occupied.match(/<select id="live-reservation-type"[^>]*>/)[0];
  assert(checkin.includes('value="2026-12-09T16:00"'));assert(checkin.includes('readonly aria-readonly="true"'));assert(type.includes('disabled'));assert(occupied.includes('<select id="live-reservation-guests"'));assert(occupied.includes('class="booking-room-line"'));assert(occupied.includes('예약 체크인 일시'));assert(occupied.includes('입실 처리 기록 '+initial.actualCheckInAt));assert(!future.match(/<input id="live-reservation-checkin"[^>]*>/)[0].includes('readonly'));
  passed.push('실제 form HTML: 예약 체크인 값·읽기 전용·별도 입실 처리 기록, 입실 전 편집 유지');
}
console.log(JSON.stringify({result:'PASS',checks:passed.length,passed},null,2));
