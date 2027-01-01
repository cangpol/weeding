import { test } from 'node:test';
import assert from 'node:assert';
import { checkLogin, createSession, validSession } from '../lib/auth.js';
import { duplicates, link, load, newGuest, restore } from '../lib/guests.js';

test('data tersimpan rusak tidak dianggap kosong', () => {
  assert.equal(load(null).broken, false);
  assert.deepEqual(load('').data.g, []);
  assert.equal(load('{"g":[').broken, true);
  assert.equal(load('{"g":5}').broken, true);
  assert.equal(load('null').broken, true);
  const ok = load('{"g":[{"id":"a","n":"Ani"}],"base":"x.test"}');
  assert.equal(ok.broken, false);
  assert.equal(ok.data.g[0].id, 'a');
  assert.equal(ok.data.base, 'x.test');
});

test('nama ganda', () => {
  const g = (n) => ({ n });
  assert.deepEqual(duplicates([g('Ani')], [g('ani'), g('Budi'), g('Budi')]), ['ani', 'Budi']);
  assert.deepEqual(duplicates([g('Ani')], [g('Budi')]), []);
});

test('login dan sesi', () => {
  delete process.env.ADMIN_PASSWORD;
  assert.equal(checkLogin('admin', ''), false);
  process.env.ADMIN_PASSWORD = 'rahasia-uji';
  assert.equal(checkLogin('admin', 'rahasia-uji'), true);
  assert.equal(checkLogin('admin', 'salah'), false);
  const t = createSession(1000);
  assert.equal(validSession(t, 2000), true);
  assert.equal(validSession(t, 1000 + 8 * 86400e3), false);
  assert.equal(validSession('9999999999999.abc', 2000), false);
  process.env.ADMIN_PASSWORD = 'baru';
  assert.equal(validSession(t, 2000), false);
});

test('link tamu', () => {
  const g = newGuest('Budi & Ani', '', 'Bapak');
  assert.equal(link(g, '', 'https://x.test'), 'https://x.test/?to=Bapak+Budi+%26+Ani');
  assert.equal(link(g, 'x.test/admin', ''), 'https://x.test/?to=Bapak+Budi+%26+Ani');
  assert.equal(newGuest('Ibu Sari', '', 'Bapak').sp, '');
  assert.throws(() => restore('{}'));
});
