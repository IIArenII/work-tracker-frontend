// Server-side only: the browser always calls the same-origin /api/* rewrite.
// NEXT_PUBLIC_API_URL is the former name, still read so that existing
// deployments keep working.
export const API_URL = (
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000"
).replace(/\/+$/, "");
