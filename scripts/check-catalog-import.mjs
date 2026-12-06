// Local XLSX, synthetic access tokens and intercepted API requests only.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin='http://127.0.0.1:4185',backend='https://aodikrxcczbogjpsjwjt.supabase.co',base='/v1/developer/room-catalog/import/';
const html=(await readFile('WIREFRAME/index.html','utf8')).replace('      void bootApplication();',`
  window.catalogQA=role=>{
    LIVE_RUNTIME.authGeneration++;LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
    LIVE_RUNTIME.config=normalizeRuntimeConfig({supabaseUrl:'${backend}',apiBaseUrl:'${backend}/functions/v1/api',supabasePublishableKey:'sb_publishable_abcdefghijklmnopqrstuvwxyz1234',featureFlags:{optionalCleaningWorkflow:true}});
    state.remote=initialRemoteState();state.role=role;state.liveView=role==='developer'?'rooms':'more';
    state.remote.auth={...state.remote.auth,status:'authenticated',session:{accessToken:'synthetic',expiresAt:Date.now()+3600000},user:{role,profileId:'synthetic',displayName:'합성 QA'}};
    state.remote.catalog={status:'ready',lastSuccessAt:new Date().toISOString(),data:{rooms:[],roomTypes:[],summary:{active:0,total:0,inactive:0}}};syncAuthState(state);render();
  };`);
function workbook(variant='text'){
  const code=`import sys,io,zipfile
from xml.etree.ElementTree import Element,SubElement,tostring
out=io.BytesIO()
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
 z.writestr('xl/workbook.xml','<workbook xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="객실" r:id="a"/><sheet name="객실 타입" r:id="b"/></sheets></workbook>')
 z.writestr('xl/_rels/workbook.xml.rels','<Relationships><Relationship Id="b" Target="worksheets/types.xml"/><Relationship Id="a" Target="/xl/worksheets/rooms.xml"/></Relationships>')
 z.writestr('xl/sharedStrings.xml','<sst><si><t>001</t></si></sst>')
 for sheet,rows in [('types',[['타입 코드','타입명','기준 인원','최대 인원','기본 청소 시간(분)','기본 청소 단가(원)'],['Suite_A','합성 스위트',2,4,30,15000]]),('rooms',[['호실','타입 코드'],['1','standard'],['001','Suite_A'],['0001','Suite_A']]+[[str(i),'Suite_A'] for i in range(100,200)])]:
  root=Element('worksheet');data=SubElement(root,'sheetData')
  for i,row in enumerate(rows,1):
   if sheet=='rooms' and sys.argv[1]=='bad' and i in [4,5]:row=['1','standard'] if i==4 else ['8765','missing']
   ri=i if i<=2 else i+2
   node=SubElement(data,'row',{'r':str(ri)})
   for j,val in enumerate(row):
    shared=sheet=='rooms' and i==3 and j==0
    numeric=isinstance(val,int) or (shared and sys.argv[1]=='numeric')
    typ='n' if numeric else 's' if shared else 'inlineStr'
    cell=SubElement(node,'c',{'r':chr(65+j)+str(ri),'t':typ})
    if typ=='inlineStr':SubElement(SubElement(cell,'is'),'t').text=str(val)
    else:SubElement(cell,'v').text='0' if shared and not numeric else str(val)
  z.writestr('xl/worksheets/'+sheet+'.xml',tostring(root,encoding='utf-8'))
sys.stdout.buffer.write(out.getvalue())`;
  return execFileSync('python3',['-c',code,variant]);
}
const file=workbook(),browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE});
const page=await browser.newPage({viewport:{width:390,height:900},serviceWorkers:'block'});
let mode='ok',existing=false,reads=0,published=false,applies=[],previews=0;
page.setDefaultTimeout(7000);
const errors=[];page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(['warning','error'].includes(m.type())&&!m.text().startsWith('Failed to load resource:'))errors.push(m.text());});
const catalog={rooms:[],roomTypes:[],summary:{active:0,total:0,inactive:0}};
const types=[{roomTypeCode:'standard',roomTypeName:'기존 타입',currentPublished:{slots:[],durationMinutes:25},expectedVersion:9},{roomTypeCode:'Suite_A',roomTypeName:'합성 스위트',currentPublished:null,expectedVersion:0}];
await page.route('**/*',async route=>{
  const url=new URL(route.request().url()),path=url.pathname.replace('/functions/v1/api',''),method=route.request().method();
  if(url.origin===origin)return route.fulfill(url.pathname==='/index.html'?{contentType:'text/html',body:html}:{status:204});
  assert.equal(url.origin,backend);const json=(data,status=200)=>route.fulfill({json:data,status});
  const body=route.request().postDataJSON();
  if(path===base+'template')return route.fulfill({body:file,contentType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  if(path===base+'preview'){
    previews++;assert.deepEqual(body.rooms.slice(0,3).map(x=>x.roomNumber),['1','001',mode==='bad'?'1':'0001']);assert.equal(body.rooms[1].rowNumber,5);assert.equal(body.roomTypes[0].baseOccupancy,2);
    assert.equal(body.rooms.length,103);assert.deepEqual(Object.keys(body.rooms[0]).sort(),['roomNumber','roomTypeCode','rowNumber']);
    if(mode==='forbidden')return json({error:{code:'DEVELOPER_REQUIRED'}},403);
    const issue=mode==='bad';const rows=['roomTypes','rooms'].flatMap(sheet=>body[sheet].map((row,i)=>({sheet,rowNumber:row.rowNumber,status:existing?'unchanged':issue&&sheet==='rooms'&&[2,3].includes(i)?'error':'new',reasonCode:issue&&sheet==='rooms'&&[2,3].includes(i)?['DUPLICATE_ROOM_NUMBER','TYPE_NOT_FOUND'][i-2]:null})));
    return json({preview:{rows,counts:{newTypes:+!existing,newRooms:existing?0:issue?101:103,errors:issue?2:0,unchanged:existing?104:0},canApply:!issue,impactFingerprint:issue?null:'a'.repeat(64),expiresAt:issue?null:new Date(Date.now()+300000).toISOString()}});
  }
  if(path===base+'apply'){
    applies.push({key:route.request().headers()['idempotency-key'],body});assert(applies.at(-1).key);
    if(mode==='conflict')return json({error:{code:'STALE_VERSION'}},409);
    if(mode==='lost'){mode='ok';return route.abort();}
    existing=true;catalog.summary={total:103,active:103,inactive:0};return json({result:{createdTypes:1,createdRooms:103,skippedRows:0}});
  }
  if(path==='/v1/developer/room-catalog'){reads++;return json({catalog});}
  if(path==='/v1/cleaning-templates'){
    if(method==='GET')return json({templates:{roomTypes:types}});
    assert.equal(body.roomTypeCode,'Suite_A');assert.equal(body.expectedVersion,0);assert.equal(body.slots[0].description,'창틀과 배수구 확인');assert.equal(body.slots[0].maxPhotos,20);
    types[1].currentPublished={durationMinutes:30,slots:body.slots};published=true;return json({template:{id:'template-qa'}});
  }
  if(method==='GET')return json({items:[],assignments:[],requests:[],submissions:[],notifications:[],availabilities:[],nextCursor:null});
  throw Error('Unexpected write '+path);
});
const click=action=>page.locator('[data-action="'+action+'"]').last().click();
const visible=text=>page.getByText(text,{exact:false}).first().waitFor();
const choose=async(bytes=file)=>page.locator('#catalog-import-file').setInputFiles({name:'qa.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',buffer:bytes});
try{
  await page.goto(origin+'/index.html');await page.evaluate(()=>catalogQA('developer'));
  const download=page.waitForEvent('download');await click('catalog-import-template');assert.equal((await download).suggestedFilename(),'room-catalog-template.xlsx');
  await choose(workbook('numeric'));await visible('호실을 텍스트로 입력하세요');assert.equal(previews,0);
  mode='forbidden';await choose();await page.locator('[data-action="catalog-import-preview"]').waitFor();assert.equal(applies.length,0);
  mode='bad';await choose(workbook('bad'));await visible('파일 안에서 호실 중복');await visible('참조할 수 없는 타입');assert.equal(await page.locator('[data-action="catalog-import-apply"]').count(),0);
  mode='ok';await choose();await visible('신규 객실 103개');assert.equal(applies.length,0);
  for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
  await page.setViewportSize({width:390,height:900});await page.locator('summary').filter({hasText:'행별 결과 보기'}).click();await page.locator('#catalog-import-file').scrollIntoViewIfNeeded();await page.screenshot({path:'WIREFRAME/QA/screenshots/catalog-import-390.png'});
  mode='conflict';await click('catalog-import-apply');await visible('객실 자료가 변경');assert.equal(reads,0);
  mode='lost';await click('catalog-import-preview');await click('catalog-import-apply');await visible('처리 결과를 확인하지 못했습니다');await click('catalog-import-apply');await page.locator('[data-live-developer-rooms]').getByText('타입 1개, 객실 103개 등록',{exact:false}).waitFor();assert.equal(reads,1);
  assert.notEqual(applies[0].key,applies[1].key);assert.deepEqual(applies[1],applies[2]);await choose();await visible('동일 104행');
  await page.evaluate(()=>catalogQA('admin'));await click('cleaning-template-edit');await visible('청소 기준 미게시');
  await page.locator('[data-action="cleaning-template-edit"][data-id="Suite_A"]').click();await page.locator('#catalog-cleaning-guide').fill('창틀과 배수구 확인');await click('cleaning-template-publish');assert(!published);await click('live-connection-confirm');await page.waitForFunction(()=>!document.querySelector('#modal-root .modal'));assert(published);
  await click('cleaning-template-edit');await page.locator('[data-id="Suite_A"]').waitFor();assert.equal(await page.getByText('청소 기준 미게시',{exact:true}).count(),0);
  await page.goto(origin+'/index.html');await page.evaluate(()=>catalogQA('maid'));assert.equal(await page.locator('#catalog-import-file,[data-action="cleaning-template-edit"]').count(),0);assert.deepEqual(errors,[]);
  console.log('PASS 103 rooms, text/shared strings, row numbers, preview, permissions, stale/retry/key replay, repeated file, new type criteria and four widths.');
}catch(error){console.error(await page.locator('main').innerText().catch(()=>''),await page.locator('#modal-root').innerText().catch(()=>''),errors);throw error;}finally{await browser.close();}

