import test from 'node:test';
import assert from 'node:assert/strict';
import { validateFile, validateDimensions, outputName, formatBytes, targetReached, MAX_BYTES, decode, processImage } from '../src/lib/image-processing.ts';

test('format and size validation', () => {
  assert.doesNotThrow(() => validateFile({type:'image/png',size:100}));
  assert.throws(() => validateFile({type:'text/plain',size:100}));
  assert.throws(() => validateFile({type:'image/jpeg',size:0}));
  assert.throws(() => validateFile({type:'image/jpeg',size:MAX_BYTES+1}));
  assert.throws(() => validateFile({type:'image/png',size:100}, ['image/jpeg']));
});
test('dimensions are bounded whole pixels', () => {
  assert.doesNotThrow(() => validateDimensions(1920,1080));
  for (const [w,h] of [[0,1],[-1,2],[1.2,3],[8193,1],[6000,6000],[NaN,1]])
    assert.throws(() => validateDimensions(w,h));
});
test('names, size display and target bounds', () => {
  assert.equal(outputName('holiday.final.PNG','image/jpeg'),'holiday.final.jpg');
  assert.equal(outputName('photo','image/png'),'photo.png');
  assert.equal(formatBytes(1024),'1.0 KB');
  assert.equal(targetReached(1024,1),true);
  assert.equal(targetReached(1025,1),false);
});
test('decoding errors are actionable', async () => {
  globalThis.createImageBitmap = async () => { throw new Error('corrupt'); };
  await assert.rejects(decode(new Blob(['bad'])), /could not be decoded/);
});
test('target failure returns a warning for lossless PNG', async () => {
  let closed = false;
  globalThis.createImageBitmap = async () => ({width:2,height:2,close(){closed=true;}});
  globalThis.document = { createElement: () => ({
    getContext: () => ({drawImage(){},fillRect(){}}),
    toBlob: cb => cb(new Blob([new Uint8Array(2048)],{type:'image/png'}))
  }) };
  const result = await processImage(new Blob(), {type:'image/png',targetKB:1});
  assert.match(result.warning,/could not be reached/);
  assert.equal(result.blob.type,'image/png'); assert.equal(closed,true);
});
test('encoder MIME fallback is rejected', async () => {
  globalThis.document = { createElement: () => ({
    getContext: () => ({drawImage(){},fillRect(){}}),
    toBlob: cb => cb(new Blob(['x'],{type:'image/png'}))
  }) };
  await assert.rejects(processImage(new Blob(),{type:'image/jpeg'}), /cannot encode/);
});

