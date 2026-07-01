import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_SIZE_BYTES = 8 * 1024 * 1024; // 8MB
const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
  "image/webp": "webp",
};

export class UploadError extends Error {}

export async function saveImage(file: File): Promise<string> {
  if (!ALLOWED_TYPES[file.type]) {
    throw new UploadError("対応していない画像形式です（JPEG/PNG/GIF/WEBPのみ）");
  }
  if (file.size > MAX_SIZE_BYTES) {
    throw new UploadError("画像サイズが大きすぎます（最大8MB）");
  }

  await mkdir(UPLOAD_DIR, { recursive: true });

  const ext = ALLOWED_TYPES[file.type];
  const filename = `${randomUUID()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(UPLOAD_DIR, filename), buffer);

  return `/uploads/${filename}`;
}
