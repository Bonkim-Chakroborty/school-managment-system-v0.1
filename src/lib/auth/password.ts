import bcrypt from "bcryptjs";

const BCRYPT_HASH_PREFIXES = ["$2a$", "$2b$", "$2y$"];

export async function hashPassword(plainText: string): Promise<string> {
  try {
    const argon2 = await import("argon2");
    return await argon2.hash(plainText, {
      type: argon2.argon2id,
      memoryCost: 19456,
      timeCost: 2,
      parallelism: 1,
    });
  } catch {
    return bcrypt.hash(plainText, 12);
  }
}

export async function verifyPassword(
  passwordHash: string,
  plainText: string
): Promise<boolean> {
  if (!passwordHash || !plainText) {
    return false;
  }

  const isBcryptHash = BCRYPT_HASH_PREFIXES.some((prefix) =>
    passwordHash.startsWith(prefix)
  );

  if (isBcryptHash) {
    try {
      return await bcrypt.compare(plainText, passwordHash);
    } catch {
      return false;
    }
  }

  try {
    const argon2 = await import("argon2");
    return await argon2.verify(passwordHash, plainText);
  } catch {
    try {
      return await bcrypt.compare(plainText, passwordHash);
    } catch {
      return false;
    }
  }
}
