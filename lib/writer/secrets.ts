import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

/**
 * Encrypts OpenRouter keys for the database (AES-256-GCM). `key` is WRITER_ENCRYPTION_KEY from
 * the server's environment, so a copy of the database alone does not reveal them.
 * Stored as "v1.<iv>.<tag>.<data>".
 */

const cipherKey = (key: string) => createHash("sha256").update(key).digest();

export function encryptSecret(plain: string, key: string): string {
  if (key.length < 32) throw new Error("WRITER_ENCRYPTION_KEY must have at least 32 characters");
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", cipherKey(key), iv);
  const data = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  return ["v1", ...[iv, cipher.getAuthTag(), data].map((b) => b.toString("base64url"))].join(".");
}

/** Null when it cannot be read, for example after WRITER_ENCRYPTION_KEY has changed. */
export function decryptSecret(stored: string, key: string): string | null {
  const [version, iv, tag, data] = stored.split(".");
  if (version !== "v1" || !iv || !tag || !data) return null;
  try {
    const decipher = createDecipheriv("aes-256-gcm", cipherKey(key), Buffer.from(iv, "base64url"), { authTagLength: 16 });
    decipher.setAuthTag(Buffer.from(tag, "base64url"));
    return Buffer.concat([decipher.update(Buffer.from(data, "base64url")), decipher.final()]).toString("utf8");
  } catch {
    return null;
  }
}

/** True when at least one stored key is ready and can still be read with `key`. */
export function hasWorkingKey(keys: { status: string; encrypted: string }[], key: string): boolean {
  return keys.some((k) => k.status === "ready" && decryptSecret(k.encrypted, key) !== null);
}
