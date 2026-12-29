import { decode, processImage } from './image-processing.ts';
export async function createPdf(files: File[], progress: (message: string) => void): Promise<Blob> {
  const { PDFDocument } = await import('pdf-lib');
  const pdf = await PDFDocument.create();
  for (const [i, file] of files.entries()) {
    progress('Adding page ' + (i + 1) + ' of ' + files.length + '…');
    // Normalize orientation and WebP support through the browser decoder.
    const bitmap = await decode(file);
    const landscape = bitmap.width >= bitmap.height;
    bitmap.close();
    const { blob } = await processImage(file, { type: 'image/jpeg', quality: 0.95, background: '#ffffff' });
    const image = await pdf.embedJpg(await blob.arrayBuffer());
    const [width, height] = landscape ? [842, 595] : [595, 842];
    const page = pdf.addPage([width, height]);
    const scale = Math.min((width - 48) / image.width, (height - 48) / image.height);
    const w = image.width * scale, h = image.height * scale;
    page.drawImage(image, { x: (width - w) / 2, y: (height - h) / 2, width: w, height: h });
  }
  const bytes = await pdf.save();
  return new Blob([new Uint8Array(bytes)], { type: 'application/pdf' });
}


