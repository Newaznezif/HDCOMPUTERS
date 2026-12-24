type SiteEnvironment = {
  NEXT_PUBLIC_SITE_URL?: string;
  VERCEL_ENV?: string;
  VERCEL_URL?: string;
};

// Keep public links stable across production deployments. Preview and local
// builds retain their own origins unless an explicit site URL is supplied.
export function resolveSiteUrl(env: SiteEnvironment): string {
  const origin = env.NEXT_PUBLIC_SITE_URL ||
    (env.VERCEL_ENV === "production" ? "https://hd-computers.vercel.app" :
      env.VERCEL_URL ? "https://" + env.VERCEL_URL : "http://localhost:3000");
  return origin.replace(/\/$/, "");
}
