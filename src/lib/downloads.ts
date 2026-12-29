export interface Download { name: string; blob: Blob }
export async function makeZip(items: Download[]): Promise<Blob> {
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  const used = new Set<string>();
  for (const item of items) {
    let name = item.name, i = 2;
    const dot = name.lastIndexOf('.');
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const ext = dot > 0 ? name.slice(dot) : '';
    while (used.has(name)) name = stem + '-' + i++ + ext;
    used.add(name); zip.file(name, await item.blob.arrayBuffer());
  }
  return zip.generateAsync({ type: 'blob' });
}
export function saveBlob(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}


