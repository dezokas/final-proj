import https from "node:https";
import { TableName } from "@/lib/types";

interface AppsScriptResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export function isSheetsConfigured(): boolean {
  const url = process.env.APPS_SCRIPT_URL?.trim();
  const secret = process.env.APPS_SCRIPT_SECRET?.trim();
  return Boolean(
    url &&
      secret &&
      url.startsWith("https://script.google.com/") &&
      !url.includes("YOUR_DEPLOYMENT_ID")
  );
}

function getAppsScriptConfig(): { url: string; secret: string } {
  const url = process.env.APPS_SCRIPT_URL?.trim();
  const secret = process.env.APPS_SCRIPT_SECRET?.trim();
  if (!url || !secret || url.includes("YOUR_DEPLOYMENT_ID")) {
    throw new Error(
      "Database Google Spreadsheet belum terhubung. Lengkapi APPS_SCRIPT_URL dan APPS_SCRIPT_SECRET di .env.local."
    );
  }
  return { url, secret };
}

function httpsPost(
  urlStr: string,
  bodyStr: string,
  timeoutMs = 15000
): Promise<{ statusCode: number; location?: string; body: string }> {
  return new Promise((resolve, reject) => {
    const u = new URL(urlStr);
    const req = https.request(
      {
        hostname: u.hostname,
        path: u.pathname + u.search,
        method: "POST",
        family: 4,
        timeout: timeoutMs,
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(bodyStr),
        },
      },
      (res) => {
        const statusCode = res.statusCode || 0;
        const location = res.headers.location;
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => {
          resolve({ statusCode, location, body: data });
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(
        new Error(
          "Koneksi ke Google Apps Script timeout. Periksa koneksi internet Anda."
        )
      );
    });
    req.on("error", reject);
    req.write(bodyStr);
    req.end();
  });
}

function httpsGet(
  urlStr: string,
  timeoutMs = 12000
): Promise<{ statusCode: number; location?: string; body: string }> {
  return new Promise((resolve, reject) => {
    const req = https.get(
      urlStr,
      {
        family: 4,
        timeout: timeoutMs,
      },
      (res) => {
        const statusCode = res.statusCode || 0;
        const location = res.headers.location;
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => {
          resolve({ statusCode, location, body: data });
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(
        new Error("Koneksi ke respons Google Apps Script timeout.")
      );
    });
    req.on("error", reject);
  });
}

async function fetchRedirectTargetWithRetry(
  urlStr: string,
  maxAttempts = 3
): Promise<{ statusCode: number; body: string }> {
  let currentUrl = urlStr;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await httpsGet(currentUrl, 10000);
      if (res.statusCode >= 300 && res.statusCode < 400 && res.location) {
        currentUrl = new URL(res.location, currentUrl).toString();
        continue;
      }
      return { statusCode: res.statusCode, body: res.body };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("Gagal mengambil respons dari Google Apps Script.");
}

async function callAppsScript<T>(payload: Record<string, unknown>): Promise<T> {
  const { url, secret } = getAppsScriptConfig();
  const bodyStr = JSON.stringify({
    ...payload,
    secret,
  });

  const postRes = await httpsPost(url, bodyStr, 15000);

  let statusCode = postRes.statusCode;
  let text = postRes.body;

  if (statusCode >= 300 && statusCode < 400 && postRes.location) {
    const redirectUrl = new URL(postRes.location, url).toString();
    const getRes = await fetchRedirectTargetWithRetry(redirectUrl, 3);
    statusCode = getRes.statusCode;
    text = getRes.body;
  }

  if (statusCode < 200 || statusCode >= 300) {
    throw new Error(
      `Gagal menghubungi Apps Script (HTTP ${statusCode}). Periksa URL deployment.`
    );
  }

  let parsed: AppsScriptResponse<T>;
  try {
    parsed = JSON.parse(text) as AppsScriptResponse<T>;
  } catch {
    throw new Error(
      "Respons Apps Script bukan JSON valid. Pastikan Web App di-deploy dengan akses 'Anyone' dan kode sudah terbaru."
    );
  }

  if (!parsed.ok) {
    throw new Error(parsed.error || "Terjadi kesalahan pada Google Apps Script.");
  }

  return parsed.data as T;
}

export async function listRecords<T>(
  table: TableName,
  query?: Record<string, string>
): Promise<T[]> {
  return callAppsScript<T[]>({ action: "list", table, query });
}

export async function getRecordById<T>(
  table: TableName,
  id: string
): Promise<T | null> {
  return callAppsScript<T | null>({ action: "getById", table, id });
}

export async function findOneRecord<T>(
  table: TableName,
  query: Record<string, string>
): Promise<T | null> {
  return callAppsScript<T | null>({ action: "findOne", table, query });
}

export async function createRecord<T>(
  table: TableName,
  data: Record<string, unknown>
): Promise<T> {
  return callAppsScript<T>({ action: "create", table, data });
}

export async function updateRecord<T>(
  table: TableName,
  id: string,
  data: Record<string, unknown>
): Promise<T> {
  return callAppsScript<T>({ action: "update", table, id, data });
}

export async function deleteRecord(
  table: TableName,
  id: string
): Promise<{ deletedId: string }> {
  return callAppsScript<{ deletedId: string }>({
    action: "delete",
    table,
    id,
  });
}
