import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../WIREFRAME/index.html', import.meta.url), 'utf8');
const block = html.slice(html.indexOf('const PASSWORD_CHANGE_HELP='), html.indexOf('async function mutationApiRequest('));
const calls = [];
const ctx = vm.createContext({
  LIVE_RUNTIME: {authGeneration: 1}, state: {remote: {auth: {user: {profileId: 'fixture'}}}},
  crypto, ApiRequestError: class extends Error {constructor(message, props){super(message); Object.assign(this, props);}},
  apiRequest: (path, options) => {calls.push({path, key: options.idempotencyKey}); return outcome();},
});
const run = expression => vm.runInContext(expression, ctx);
run('let pendingPasswordChange=null;'+block);
let outcome;
const send = () => run("sendPasswordChange({currentPassword:'current-fixture',newPassword:'new-fixture'})");
const fail = (code, status) => {outcome = async () => {throw Object.assign(new Error(), {code,status,requestId:'fixture-id'});};};
for (const [code, status] of [['PASSWORD_CHANGE_IN_PROGRESS',409],['PASSWORD_STATE_UPDATE_FAILED',500],['NETWORK_ERROR',0]]) {
  fail(code, status);
  await assert.rejects(send(), e => e.code === code);
  assert.equal(run('pendingPasswordChange.requestId'), 'fixture-id');
}
await assert.rejects(run("sendPasswordChange({currentPassword:'other',newPassword:'other'})"));
assert.equal(calls.length,3);
assert.equal(new Set(calls.map(c=>c.key)).size,1);
let complete;
outcome=()=>new Promise(resolve=>{complete=resolve;});
const active=send();
await assert.rejects(send());
assert.equal(calls.length,4);
complete({data:null});
await active;
assert.equal(run('pendingPasswordChange'),null);
fail('PASSWORD_STATE_INCONSISTENT',409);
await assert.rejects(send());
assert.equal(run('pendingPasswordChange.body'),null);
await assert.rejects(send());
assert.equal(calls.length,5);
run('pendingPasswordChange=null'); // operator-confirmed failure and explicit restart
outcome=async()=>({data:null});
await send();
assert.notEqual(calls[4].key,calls[5].key);
fail('PASSWORD_CHANGE_IN_PROGRESS',409);
await assert.rejects(send());
ctx.LIVE_RUNTIME.authGeneration++;
await assert.rejects(send(), e=>e.code==='SESSION_CHANGED');
assert.equal(run('pendingPasswordChange'),null);
assert.equal(calls.length,7);
console.log('PASS: uncertain password command, same-session/manual replay, new input, duplicate, support and cleared session.');
