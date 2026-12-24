import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DEFAULT_MAYA_TTS_VOICE,
  buildCustomTtsHeaders,
  buildCustomTtsRequestBody,
  detectCustomAudioExtension,
  extractAudioPayloadFromJson,
  maskSecretHint,
  normalizeCustomTtsBaseUrl,
  parseCustomTtsHealthPayload,
  resolveCustomTtsEndpoint,
  resolveCustomTtsHealthBaseUrl,
} from './maya_tts_client';

test('normalizeCustomTtsBaseUrl validates protocols and trims trailing slashes', () => {
  assert.equal(
    normalizeCustomTtsBaseUrl('https://semi-organizational-frankfurt-rentals.trycloudflare.com/'),
    'https://semi-organizational-frankfurt-rentals.trycloudflare.com'
  );
  assert.equal(
    normalizeCustomTtsBaseUrl('  "http://localhost:8001/v1/"  '),
    'http://localhost:8001/v1'
  );
  assert.equal(normalizeCustomTtsBaseUrl('ftp://invalid.example.com'), null);
  assert.equal(normalizeCustomTtsBaseUrl('not-a-url'), null);
});

test('resolveCustomTtsEndpoint and resolveCustomTtsHealthBaseUrl handle base, /v1, /tts, and /v1/tts inputs', () => {
  const host = 'https://semi-organizational-frankfurt-rentals.trycloudflare.com';
  assert.equal(resolveCustomTtsEndpoint(host), `${host}/v1/tts`);
  assert.equal(resolveCustomTtsEndpoint(`${host}/v1`), `${host}/v1/tts`);
  assert.equal(resolveCustomTtsEndpoint(`${host}/v1/tts`), `${host}/v1/tts`);
  assert.equal(resolveCustomTtsEndpoint(`${host}/tts`), `${host}/v1/tts`);
  assert.equal(resolveCustomTtsEndpoint('not-a-url'), null);

  assert.equal(resolveCustomTtsHealthBaseUrl(host), host);
  assert.equal(resolveCustomTtsHealthBaseUrl(`${host}/v1`), host);
  assert.equal(resolveCustomTtsHealthBaseUrl(`${host}/v1/tts`), host);
  assert.equal(resolveCustomTtsHealthBaseUrl(`${host}/tts`), host);
});

test('buildCustomTtsHeaders matches Maya2 curl reference headers', () => {
  const withoutKey = buildCustomTtsHeaders('');
  assert.equal(withoutKey['accept'], '*/*');
  assert.equal(withoutKey['Content-Type'], 'application/json');
  assert.equal(withoutKey['X-API-Key'], undefined);
  assert.equal(withoutKey['Authorization'], undefined);

  const withKey = buildCustomTtsHeaders('secret_key_123');
  assert.equal(withKey['accept'], '*/*');
  assert.equal(withKey['Content-Type'], 'application/json');
  assert.equal(withKey['X-API-Key'], 'secret_key_123');
  assert.equal(withKey['Authorization'], undefined);
});

test('buildCustomTtsRequestBody formats Maya2 /v1/tts payload with voice Ritvik and normalize true', () => {
  assert.deepEqual(buildCustomTtsRequestBody({ text: '  Namaste Bharat  ' }), {
    text: 'Namaste Bharat',
    lang: 'hi',
    voice: DEFAULT_MAYA_TTS_VOICE,
    normalize: true,
  });
  assert.deepEqual(
    buildCustomTtsRequestBody({ text: 'Hello', lang: 'en', voice: 'vaidehi', normalize: false }),
    {
      text: 'Hello',
      lang: 'en',
      voice: 'vaidehi',
      normalize: false,
    }
  );
});

test('parseCustomTtsHealthPayload detects Maya2 Hindi TTS online and model_loaded status', () => {
  const res = parseCustomTtsHealthPayload(
    { service: 'Maya2 Hindi TTS API', status: 'online' },
    'https://semi-organizational-frankfurt-rentals.trycloudflare.com'
  );
  assert.equal(res.ok, true);
  assert.equal(res.serviceName, 'Maya2 Hindi TTS API');
  assert.match(res.statusText, /online/i);

  const liveShape = parseCustomTtsHealthPayload(
    { status: 'ok', model_loaded: true },
    'https://semi-organizational-frankfurt-rentals.trycloudflare.com'
  );
  assert.equal(liveShape.ok, true);
  assert.match(liveShape.statusText, /ok/i);

  const unloadedShape = parseCustomTtsHealthPayload(
    { status: 'ok', model_loaded: false },
    'https://semi-organizational-frankfurt-rentals.trycloudflare.com'
  );
  assert.equal(unloadedShape.ok, false);
});

test('extractAudioPayloadFromJson handles base64, data URLs, remote URLs, and errors', () => {
  const b64 = Buffer.from('RIFF1234WAVEfmt ').toString('base64');
  const fromField = extractAudioPayloadFromJson({ audio_base64: b64 });
  assert.ok(fromField.buffer);
  assert.equal(detectCustomAudioExtension(fromField.buffer, ''), '.wav');

  const fromDataUrl = extractAudioPayloadFromJson({ audio: `data:audio/mpeg;base64,${Buffer.from('ID3test').toString('base64')}` });
  assert.ok(fromDataUrl.buffer);
  assert.equal(fromDataUrl.contentType, 'audio/mpeg');
  assert.equal(detectCustomAudioExtension(fromDataUrl.buffer, fromDataUrl.contentType), '.mp3');

  const fromUrl = extractAudioPayloadFromJson({ audio_url: '/files/out.wav' });
  assert.equal(fromUrl.remoteAudioPath, '/files/out.wav');

  assert.throws(() => extractAudioPayloadFromJson({ error: 'Unauthorized' }), /Unauthorized/);
});

test('maskSecretHint never leaks short secrets', () => {
  assert.equal(maskSecretHint(''), '');
  assert.equal(maskSecretHint('abc'), '••••••');
  assert.equal(maskSecretHint('maya_secret_9876'), 'may••••876');
});
