import test from 'node:test';
import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { makeZip } from '../src/lib/downloads.ts';

test('ZIP preserves files with duplicate names', async () => {
  const blob = await makeZip([
    {name:'photo.jpg',blob:new Blob(['first'])},
    {name:'photo.jpg',blob:new Blob(['second'])},
    {name:'photo-2.jpg',blob:new Blob(['third'])}
  ]);
  assert.equal(blob.type,'application/zip');
  const zip = await JSZip.loadAsync(await blob.arrayBuffer());
  assert.equal(await zip.file('photo.jpg').async('string'),'first');
  assert.equal(await zip.file('photo-2.jpg').async('string'),'second');
  assert.equal(await zip.file('photo-2-2.jpg').async('string'),'third');
});

