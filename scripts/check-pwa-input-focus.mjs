import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const html = await readFile(new URL('../WIREFRAME/index.html', import.meta.url), 'utf8');
const origin = 'http://127.0.0.1:4897';
const project = 'https://aodikrxcczbogjpsjwjt.supabase.co';
const actor = { profileId: '10000000-0000-4000-8000-000000000001', displayName: '합성 관리자', role: 'admin' };
const browser = await chromium.launch({ executablePath: process.env.RMS_QA_BROWSER_EXECUTABLE });

try {
  const page = await browser.newPage();
  page.setDefaultTimeout(8000);
  await page.routeWebSocket('**/*', () => {});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    const registration = new EventTarget();
    navigator.serviceWorker.register = async () => registration;
    Object.defineProperty(navigator.serviceWorker, 'controller', { value: {} });
    window.pwaTest = { messages: [], prompts: 0 };
    window.pwaTest.send = (type, outcome = 'accepted') => {
      if (type === 'beforeinstallprompt') {
        const prompt = new Event(type, { cancelable: true });
        prompt.prompt = async () => { window.pwaTest.prompts++; };
        prompt.userChoice = Promise.resolve({ outcome });
        window.dispatchEvent(prompt);
      } else if (type === 'updatefound') {
        const worker = new EventTarget();
        registration.installing = worker;
        registration.dispatchEvent(new Event(type));
        worker.state = 'installed';
        worker.postMessage = message => window.pwaTest.messages.push(message.type);
        registration.waiting = worker;
        worker.dispatchEvent(new Event('statechange'));
      } else if (type === 'SW_ACTIVATED') {
        registration.waiting = null;
        navigator.serviceWorker.dispatchEvent(new MessageEvent('message', { data: { type } }));
      } else {
        window.dispatchEvent(new Event(type));
      }
    };
  });
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === origin && url.pathname === '/index.html') return route.fulfill({ contentType: 'text/html', body: html });
    if (url.origin === origin && url.pathname === '/runtime-config.json') return route.fulfill({ json: { mode: 'live', apiBaseUrl: project + '/functions/v1/api', supabaseUrl: project, supabasePublishableKey: 'sb_publishable_synthetic_test_only_123456789' } });
    if (url.origin === origin) return route.fulfill({ status: 204 });
    assert.equal(url.origin, project);
    const path = url.pathname.replace('/functions/v1/api', '');
    if (path === '/v1/auth/login') return route.fulfill({ json: { accessToken: 'synthetic-access', refreshToken: 'synthetic-refresh', expiresIn: 3600, user: actor } });
    if (path === '/v1/auth/me') return route.fulfill({ json: { user: actor } });
    if (path === '/v1/notifications/unread-count') return route.fulfill({ json: { unreadCount: 0 } });
    if (path === '/v1/complaints') return route.fulfill({ json: { complaints: [], nextCursor: null } });
    throw new Error(`Unexpected request: ${path}`);
  });
  await page.goto(origin + '/index.html?view=more');
  const login = page.locator('#login-id'), password = page.locator('#login-password');
  await login.fill('qa.operator');
  await password.fill('qa-password');
  for (const width of [360, 390, 768, 820, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const field of [login, password]) {
      await field.focus();
      for (const event of ['SW_ACTIVATED', 'beforeinstallprompt', 'appinstalled', 'updatefound']) {
        const preserved = await field.evaluate((input, type) => {
          input.setSelectionRange(2, 4);
          window.pwaTest.send(type);
          return input.isConnected && document.activeElement === input && input.selectionStart === 2 && input.selectionEnd === 4;
        }, event);
        assert(preserved, `${width}px ${event} lost input focus or selection`);
        assert.equal(await login.inputValue(), 'qa.operator');
        assert.equal(await password.inputValue(), 'qa-password');
      }
    }
  }

  await page.reload();
  await login.fill('qa.operator');
  await password.fill('qa-password');
  await page.locator('#login-form button[type="submit"]').click();
  const control = page.locator('[data-pwa-install]');
  await control.getByText('설치 방법', { exact: true }).waitFor();
  await page.evaluate(() => window.pwaTest.send('beforeinstallprompt', 'dismissed'));
  await control.getByText('앱 설치', { exact: true }).click();
  await control.getByText('설치 방법', { exact: true }).waitFor();
  await page.evaluate(() => window.pwaTest.send('beforeinstallprompt'));
  await control.click();
  await control.getByText('설치됨', { exact: true }).waitFor();
  assert(await control.isDisabled());
  await page.evaluate(() => window.pwaTest.send('updatefound'));
  await control.getByText('새 버전 적용', { exact: true }).click();
  assert.deepEqual(await page.evaluate(() => window.pwaTest.messages), ['SKIP_WAITING']);
  await page.evaluate(() => window.pwaTest.send('SW_ACTIVATED'));
  assert(await control.isDisabled());
  assert.equal(await control.textContent(), '설치됨');
  assert.equal(await page.evaluate(() => window.pwaTest.prompts), 2);
  await page.getByRole('button', { name: '비밀번호 변경', exact: true }).click();
  const currentPassword = page.locator('#current-password');
  await currentPassword.fill('qa-current');
  await page.evaluate(() => window.pwaTest.send('SW_ACTIVATED'));
  assert.equal(await currentPassword.inputValue(), 'qa-current');
  assert(await currentPassword.evaluate(input => input === document.activeElement));
  assert.deepEqual(errors, []);
  console.log('PASS login input and selection at five widths, password change, install and update actions.');
} finally {
  await browser.close();
}
