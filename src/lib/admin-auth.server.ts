import { createHmac, timingSafeEqual } from "node:crypto";
import {
  deleteCookie,
  getCookie,
  setCookie,
} from "@tanstack/react-start/server";

const COOKIE_NAME = "nawe_admin_session";
const SESSION_TTL_SECONDS = 12 * 60 * 60;

function getAdminPassword(): string | undefined {
  return process.env["ADMIN_PASSWORD"];
}

function getSessionSecret(): string | undefined {
  return process.env["ADMIN_SESSION_SECRET"];
}

export function isAdminConfigured(): boolean {
  return (
    (getAdminPassword()?.length ?? 0) >= 32 &&
    (getSessionSecret()?.length ?? 0) >= 32
  );
}

function signaturesMatch(left: string, right: string): boolean {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return (
    leftBuffer.length === rightBuffer.length &&
    timingSafeEqual(leftBuffer, rightBuffer)
  );
}

export function verifyAdminPassword(password: string): boolean {
  const expected = getAdminPassword();
  if (!expected || !isAdminConfigured()) return false;
  return signaturesMatch(password, expected);
}

function signExpiration(expiration: string): string {
  const secret = getSessionSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not configured.");
  return createHmac("sha256", secret).update(expiration).digest("hex");
}

export function createAdminSession(): void {
  const expiration = String(
    Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  );
  setCookie(COOKIE_NAME, `${expiration}.${signExpiration(expiration)}`, {
    httpOnly: true,
    secure: process.env["NODE_ENV"] === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export function clearAdminSession(): void {
  deleteCookie(COOKIE_NAME, { path: "/" });
}

export function hasAdminSession(): boolean {
  if (!isAdminConfigured()) return false;

  const value = getCookie(COOKIE_NAME);
  const [expiration, signature] = value?.split(".") ?? [];
  if (
    !expiration ||
    !signature ||
    !/^\d+$/.test(expiration) ||
    !/^[a-f0-9]{64}$/i.test(signature)
  ) {
    return false;
  }

  const expiresAt = Number(expiration);
  const now = Math.floor(Date.now() / 1000);
  if (
    !Number.isSafeInteger(expiresAt) ||
    expiresAt <= now ||
    expiresAt > now + SESSION_TTL_SECONDS
  ) {
    return false;
  }

  return signaturesMatch(signature, signExpiration(expiration));
}
