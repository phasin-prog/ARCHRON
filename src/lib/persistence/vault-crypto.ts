/**
 * ARCHRON Sovereign Portable Vault Cryptography (Bible Vol.08 Layer 3)
 * PBKDF2 (SHA-256, 310,000 iterations) + AES-256-GCM using native WebCrypto API.
 * Zero external dependencies — runs 100% locally in browser or Node 24.
 */

export const VAULT_FORMAT = "archron-vault";
export const VAULT_VERSION = 1;
export const PBKDF2_ITERATIONS = 310_000;

export interface EncryptedVaultEnvelope {
  format: typeof VAULT_FORMAT;
  version: typeof VAULT_VERSION;
  kdf: "PBKDF2-SHA256";
  iterations: number;
  cipher: "AES-256-GCM";
  salt: string; // base64 (16 bytes)
  iv: string; // base64 (12 bytes)
  ciphertext: string; // base64
  createdAt: string;
}

function getCrypto(): Crypto {
  if (typeof globalThis.crypto !== "undefined" && globalThis.crypto.subtle) {
    return globalThis.crypto;
  }
  throw new Error("WebCrypto API is unavailable in this environment.");
}

function toBase64(bytes: Uint8Array): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(bytes).toString("base64");
  }
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function fromBase64(b64: string): Uint8Array<ArrayBuffer> {
  if (typeof Buffer !== "undefined") {
    const buf = Buffer.from(b64, "base64");
    const out = new Uint8Array(new ArrayBuffer(buf.length));
    out.set(buf);
    return out;
  }
  const bin = atob(b64);
  const out = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function deriveAesKey(
  passphrase: string,
  salt: Uint8Array<ArrayBuffer>,
  iterations: number,
  usage: KeyUsage[],
): Promise<CryptoKey> {
  const cryptoApi = getCrypto();
  const enc = new TextEncoder();
  const baseKey = await cryptoApi.subtle.importKey(
    "raw",
    enc.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return cryptoApi.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations,
      hash: "SHA-256",
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    usage,
  );
}

export async function encryptVault(
  plaintextJson: string,
  passphrase: string,
  iterations = PBKDF2_ITERATIONS,
): Promise<EncryptedVaultEnvelope> {
  if (passphrase.trim().length < 6) {
    throw new Error("รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร");
  }
  const cryptoApi = getCrypto();
  const salt = new Uint8Array(new ArrayBuffer(16));
  const iv = new Uint8Array(new ArrayBuffer(12));
  cryptoApi.getRandomValues(salt);
  cryptoApi.getRandomValues(iv);

  const key = await deriveAesKey(passphrase, salt, iterations, ["encrypt"]);
  const encoded = new TextEncoder().encode(plaintextJson);
  const cipherBuf = await cryptoApi.subtle.encrypt({ name: "AES-GCM", iv }, key, encoded);

  return {
    format: VAULT_FORMAT,
    version: VAULT_VERSION,
    kdf: "PBKDF2-SHA256",
    iterations,
    cipher: "AES-256-GCM",
    salt: toBase64(salt),
    iv: toBase64(iv),
    ciphertext: toBase64(new Uint8Array(cipherBuf)),
    createdAt: new Date().toISOString(),
  };
}

export async function decryptVault(
  envelope: EncryptedVaultEnvelope,
  passphrase: string,
): Promise<string> {
  if (envelope.format !== VAULT_FORMAT || envelope.version !== VAULT_VERSION) {
    throw new Error("รูปแบบไฟล์ .archron-vault ไม่ถูกต้อง");
  }
  const cryptoApi = getCrypto();
  const salt = fromBase64(envelope.salt);
  const iv = fromBase64(envelope.iv);
  const ciphertext = fromBase64(envelope.ciphertext);
  const key = await deriveAesKey(passphrase, salt, envelope.iterations || PBKDF2_ITERATIONS, [
    "decrypt",
  ]);
  try {
    const plainBuf = await cryptoApi.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext);
    return new TextDecoder().decode(plainBuf);
  } catch {
    throw new Error("รหัสผ่านไม่ถูกต้องหรือไฟล์ถูกแก้ไข");
  }
}
