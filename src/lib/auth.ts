import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { getRecordById, isSheetsConfigured, listRecords } from "@/lib/sheets";
import {
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  signSessionToken,
  verifySessionToken,
} from "@/lib/session-token";
import { RoleRecord, SafeUser, SessionPayload, UserRecord } from "@/lib/types";

export { SESSION_COOKIE_NAME, signSessionToken, verifySessionToken };

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

export async function verifyPassword(
  plain: string,
  hash: string
): Promise<boolean> {
  if (!plain || !hash) return false;
  return bcrypt.compare(plain, hash);
}

export function buildSessionCookieOptions() {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

export async function getSessionPayload(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

/**
 * Memverifikasi sesi di server sekaligus memastikan akun masih aktif
 * dan role terbaru cocok dengan data di Google Spreadsheet.
 */
export async function getAuthenticatedUser(): Promise<SafeUser | null> {
  const payload = await getSessionPayload();
  if (!payload) return null;

  if (!isSheetsConfigured()) {
    return null;
  }

  try {
    const user = await getRecordById<UserRecord>("Users", payload.userId);
    if (!user || String(user.status).toLowerCase() !== "active") {
      return null;
    }

    const roles = await listRecords<RoleRecord>("Roles");
    const role = roles.find((r) => r.id === user.role_id);

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role_id: user.role_id,
      role_name: role ? String(role.name).toLowerCase() : "user",
      status: user.status,
      created_at: user.created_at,
      updated_at: user.updated_at,
    };
  } catch {
    return null;
  }
}

export async function requireAdminUser(): Promise<
  { user: SafeUser } | { error: string; status: number }
> {
  const payload = await getSessionPayload();
  if (!payload) {
    return { error: "Silakan login terlebih dahulu.", status: 401 };
  }

  const user = await getAuthenticatedUser();
  if (!user) {
    return {
      error: "Sesi tidak valid atau akun sedang nonaktif.",
      status: 401,
    };
  }

  if (user.role_name !== "admin") {
    return {
      error: "Akses ditolak. Hanya admin yang dapat membuka fitur ini.",
      status: 403,
    };
  }

  return { user };
}
