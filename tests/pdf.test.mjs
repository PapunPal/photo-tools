import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PDFDocument } from 'pdf-lib';
import { createPdf } from '../src/lib/pdf.ts';
import { validateStillImage } from '../src/lib/image-processing.ts';

test('animated PNG and WebP are rejected', async () => {
  const png = new Uint8Array([137,80,78,71,13,10,26,10, 0,0,0,0,97,99,84,76, 0,0,0,0]);
  const webp = new Uint8Array([82,73,70,70,12,0,0,0,87,69,66,80, 65,78,73,77,0,0,0,0]);
  await assert.rejects(validateStillImage(new Blob([png],{type:'image/png'})),/Animated/);
  await assert.rejects(validateStillImage(new Blob([webp],{type:'image/webp'})),/Animated/);
});
test('PDF pages follow input order and retain orientation', async () => {
  const wide = await readFile(new URL('./fixtures/wide.jpg', import.meta.url));
  const tall = await readFile(new URL('./fixtures/tall.jpg', import.meta.url));
  const files = [new File([tall],'tall.jpg',{type:'image/jpeg'}),new File([wide],'wide.jpg',{type:'image/jpeg'})];
  globalThis.createImageBitmap = async file => ({width:file.name === 'tall.jpg' ? 20 : 40, height:file.name === 'tall.jpg' ? 40 : 20, name:file.name, close(){}});
  globalThis.document = {createElement: () => {
    let name;
    return {getContext: () => ({fillRect(){}, drawImage(bitmap){name=bitmap.name;}}),
      toBlob: cb => cb(new Blob([name === 'tall.jpg' ? tall : wide],{type:'image/jpeg'}))};
  }};
  const messages = [];
  const blob = await createPdf(files, m => messages.push(m));
  assert.equal(blob.type,'application/pdf');
  const pdf = await PDFDocument.load(await blob.arrayBuffer());
  assert.equal(pdf.getPageCount(),2);
  assert.deepEqual(pdf.getPages().map(p=>[p.getWidth(),p.getHeight()]),[[595,842],[842,595]]);
  assert.equal(messages.length,2);
});

