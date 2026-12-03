import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { del, put } from "@vercel/blob";

const UPLOAD_ROOT = path.join(process.cwd(), "public", "uploads");
const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

const ALLOWED_MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function getBlobToken(): string | undefined {
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!token || token.includes("ganti_dengan_token_anda")) {
    return undefined;
  }
  return token;
}

export function isCloudStorageConfigured(): boolean {
  return Boolean(getBlobToken());
}

/**
 * Menyimpan file media ke Vercel Blob (jika BLOB_READ_WRITE_TOKEN tersedia).
 * Saat development lokal tanpa token, otomatis fallback ke folder `public/uploads/`.
 */
export async function saveFile(file: File): Promise<string> {
  const ext = ALLOWED_MIME_TO_EXT[file.type.toLowerCase()];
  if (!ext) {
    throw new Error(
      "Format gambar tidak didukung. Gunakan file JPG, PNG, atau WEBP."
    );
  }

  if (file.size <= 0) {
    throw new Error("File gambar kosong.");
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Ukuran gambar maksimal 2 MB.");
  }

  const safeBase = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

  const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;
  const filename = `${safeBase || "media"}-${uniqueSuffix}.${ext}`;

  const blobToken = getBlobToken();
  if (blobToken) {
    const blob = await put(`news/${filename}`, file, {
      access: "public",
      token: blobToken,
      contentType: file.type,
    });
    return blob.url;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "Penyimpanan cloud belum aktif: BLOB_READ_WRITE_TOKEN belum diatur di Vercel Environment Variables."
    );
  }

  await fs.mkdir(UPLOAD_ROOT, { recursive: true });
  const destination = path.join(UPLOAD_ROOT, filename);
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(destination, buffer);

  return `/uploads/${filename}`;
}

export async function deleteFile(publicPath: string): Promise<void> {
  if (!publicPath) {
    return;
  }

  if (
    publicPath.startsWith("https://") &&
    publicPath.includes("blob.vercel-storage.com")
  ) {
    const blobToken = getBlobToken();
    if (!blobToken) return;
    try {
      await del(publicPath, { token: blobToken });
    } catch {
      // Abaikan jika blob sudah terhapus
    }
    return;
  }

  if (!publicPath.startsWith("/uploads/")) {
    return;
  }

  const filename = path.basename(publicPath);
  if (!filename || filename === ".gitkeep") {
    return;
  }

  const targetPath = path.join(UPLOAD_ROOT, filename);
  const resolved = path.resolve(targetPath);
  if (!resolved.startsWith(path.resolve(UPLOAD_ROOT))) {
    return;
  }

  try {
    await fs.unlink(resolved);
  } catch {
    // Abaikan jika file sudah tidak ada di disk
  }
}
