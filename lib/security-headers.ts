type Header = { key: string; value: string };

/** Headers for every response. Only the Vercel production deployment may be indexed. */
export function securityHeaders(vercelEnv: string | undefined): Header[] {
  const headers: Header[] = [
    {
      // Script and style sources are not restricted yet: that needs nonces,
      // which would make every page render dynamically.
      key: "Content-Security-Policy",
      value: "base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'",
    },
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    // The oral exam needs the microphone; nothing needs the camera or location.
    { key: "Permissions-Policy", value: "camera=(), geolocation=(), microphone=(self)" },
  ];

  if (vercelEnv !== "production") {
    headers.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
  }

  return headers;
}
