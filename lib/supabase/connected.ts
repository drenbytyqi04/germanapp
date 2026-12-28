import "server-only";

/** Whether this deployment has a database. Without one the site still shows its pages and the test. */
export function databaseIsConnected() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY &&
      process.env.SUPABASE_SECRET_KEY &&
      process.env.HASH_SALT,
  );
}
