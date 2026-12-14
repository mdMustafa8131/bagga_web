const MAX_PHOTO = 1_048_576;
const MIN_PHOTO = 10_240;
const MAX_PDF = 307_200;
const MIN_PDF = 10_240;

export type MediaResult =
  | { ok: true; file: File; preview: string; note: string }
  | { ok: false; note: string };

async function loadImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    await new Promise<void>((res, rej) => {
      img.onload = () => res();
      img.onerror = () => rej(new Error("decode"));
      img.src = url;
    });
    return img;
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 4_000);
  }
}

function borderLuma(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const pts: [number, number][] = [];
  for (let x = 0; x < w; x += 6) { pts.push([x, 1], [x, h - 2]); }
  for (let y = 0; y < h; y += 6) { pts.push([1, y], [w - 2, y]); }
  let sum = 0;
  for (const [x, y] of pts) {
    const d = ctx.getImageData(x, y, 1, 1).data;
    sum += 0.299 * (d[0] ?? 0) + 0.587 * (d[1] ?? 0) + 0.114 * (d[2] ?? 0);
  }
  return pts.length ? sum / pts.length : 0;
}

export async function preparePhoto(input: File): Promise<MediaResult> {
  if (!/^image\/(jpeg|png|webp)$/.test(input.type)) {
    return { ok: false, note: "Serve un JPEG o PNG (niente HEIC)." };
  }
  let img: HTMLImageElement;
  try {
    img = await loadImage(input);
  } catch {
    return { ok: false, note: "Immagine illeggibile, riprova." };
  }

  const side = Math.min(img.naturalWidth, img.naturalHeight);
  const sx = (img.naturalWidth - side) / 2;
  const sy = (img.naturalHeight - side) / 2;

  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 600;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { ok: false, note: "Canvas non disponibile nel browser." };

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, 600, 600);
  ctx.drawImage(img, sx, sy, side, side, 0, 0, 600, 600);

  const luma = borderLuma(ctx, 600, 600);
  let blob: Blob | null = null;
  for (const q of [0.94, 0.9, 0.84, 0.76, 0.68, 0.6]) {
    blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", q));
    if (blob && blob.size >= MIN_PHOTO && blob.size <= MAX_PHOTO) break;
  }
  if (!blob) return { ok: false, note: "Conversione non riuscita." };
  if (blob.size > MAX_PHOTO) return { ok: false, note: `File troppo grande (${Math.round(blob.size / 1024)} KB, max 1 MB).` };
  if (blob.size < MIN_PHOTO) return { ok: false, note: "File troppo piccolo, usa uno scatto più definito." };

  const file = new File([blob], "foto-51x51.jpg", { type: "image/jpeg" });
  const note = luma >= 235
    ? "Sfondo bianco rilevato. Togli occhiali e scopri le orecchie."
    : "Sfondo non perfettamente bianco: verificalo prima di inviare.";
  return { ok: true, file, preview: URL.createObjectURL(blob), note };
}

export async function checkPassport(input: File): Promise<MediaResult> {
  if (input.type === "application/pdf") {
    if (input.size > MAX_PDF) return { ok: false, note: `PDF troppo grande (${Math.round(input.size / 1024)} KB, max 300 KB).` };
    if (input.size < MIN_PDF) return { ok: false, note: "PDF troppo piccolo (min 10 KB)." };
    const head = new Uint8Array(await input.slice(0, 5).arrayBuffer());
    const sig = String.fromCharCode(...head);
    if (sig !== "%PDF-") return { ok: false, note: "Il file non è un PDF valido." };
    return { ok: true, file: input, preview: "", note: "PDF conforme per dimensione e firma. Controlla che le righe MRZ siano nitide." };
  }
  if (!/^image\/(jpeg|png|webp)$/.test(input.type)) {
    return { ok: false, note: "Carica un PDF oppure una foto JPG/PNG da convertire." };
  }
  const img = await loadImage(input).catch(() => null);
  if (!img) return { ok: false, note: "Immagine illeggibile." };
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
  canvas.width = Math.round(img.naturalWidth * scale);
  canvas.height = Math.round(img.naturalHeight * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return { ok: false, note: "Canvas non disponibile." };
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", 0.82));
  if (!blob) return { ok: false, note: "Conversione non riuscita." };
  const file = new File([blob], "passaporto.jpg", { type: "image/jpeg" });
  return {
    ok: true,
    file,
    preview: URL.createObjectURL(blob),
    note: `Foto pronta (${Math.round(blob.size / 1024)} KB). Invieremo l'immagine: la convertiamo noi in PDF 10–300 KB.`,
  };
}