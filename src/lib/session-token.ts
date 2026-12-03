import { SignJWT, jwtVerify } from "jose";
import { SessionPayload } from "@/lib/types";

export const SESSION_COOKIE_NAME = "idn_sports_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 hari

function getSessionSecretKey(): Uint8Array {
  const secret =
    process.env.SESSION_SECRET?.trim() ||
    (process.env.NODE_ENV !== "production"
      ? "dev-only-fallback-session-secret-change-in-env"
      : "");

  if (!secret || secret.length < 16) {
    throw new Error(
      "SESSION_SECRET belum diatur atau terlalu pendek (minimal 16 karakter)."
    );
  }
  return new TextEncoder().encode(secret);
}

export async function signSessionToken(payload: SessionPayload): Promise<string> {
  const key = getSessionSecretKey();
  return new SignJWT({
    userId: payload.userId,
    email: payload.email,
    name: payload.name,
    roleId: payload.roleId,
    roleName: payload.roleName,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(key);
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const key = getSessionSecretKey();
    const { payload } = await jwtVerify(token, key);
    if (
      typeof payload.userId !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.roleName !== "string"
    ) {
      return null;
    }
    return {
      userId: payload.userId,
      email: payload.email,
      name: typeof payload.name === "string" ? payload.name : "",
      roleId: typeof payload.roleId === "string" ? payload.roleId : "",
      roleName: payload.roleName,
    };
  } catch {
    return null;
  }
}
