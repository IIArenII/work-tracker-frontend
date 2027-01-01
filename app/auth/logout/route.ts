import { cookies } from "next/headers";
import { API_URL } from "@/helperFunctions/apiUrl";

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  if (token) {
    try {
      await fetch(`${API_URL}/api/auth/logout`, {
        method: "POST",
        headers: { Cookie: `token=${encodeURIComponent(token.value)}` },
        signal: AbortSignal.timeout(5000),
      });
    } catch (error) {
      // The cookie is cleared below even when the back end is unreachable.
      console.error("Back-end logout failed:", error);
    }
  }

  cookieStore.delete("token");
  return new Response(null, { status: 204 });
}
