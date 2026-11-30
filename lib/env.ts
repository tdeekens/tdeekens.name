/**
 * Reads an env var, treating an empty value as unset: GitHub Actions passes
 * unset `vars.*` as empty strings, so `??` alone would keep `''`.
 */
export const readEnv = (name: string, fallback?: string): string | undefined =>
  process.env[name]?.trim() || fallback;

/** Like `readEnv`, but throws naming every missing variable at once. */
export function requireEnv<TName extends string>(
  ...names: TName[]
): Record<TName, string> {
  const missing = names.filter((name) => !readEnv(name));
  if (missing.length > 0) {
    throw new Error(`Missing required env: ${missing.join(', ')}`);
  }
  return Object.fromEntries(
    names.map((name) => [name, readEnv(name)]),
  ) as Record<TName, string>;
}
