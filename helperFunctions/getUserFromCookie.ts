import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { API_URL } from "./apiUrl";

export type UserRole = "admin" | "supervisor" | "worker";

export type SessionUser = {
  userId: number;
  fullname: string;
  userRole: UserRole;
  isDemo: boolean;
};

const dashboards: Record<UserRole, string> = {
  admin: "/roles/admin",
  supervisor: "/roles/supervisor",
  worker: "/roles/worker",
};

async function verifyToken(token: string): Promise<SessionUser | null> {
  try {
    const response = await fetch(`${API_URL}/api/auth/verify`, {
      headers: { Cookie: `token=${encodeURIComponent(token)}` },
      cache: "no-store", // Don't cache auth checks
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return null;

    const { user } = await response.json();
    if (!user || !Object.hasOwn(dashboards, user.userRole)) return null;

    return {
      userId: user.userId,
      fullname: user.fullname,
      userRole: user.userRole,
      isDemo: user.isDemo === true,
    };
  } catch (error) {
    console.error("Session check failed:", error);
    return null;
  }
}

/**
 * Returns the signed-in user, checked by the back end. Redirects to the login
 * page without a valid session, and to the user's own dashboard when their role
 * is not allowed. redirect() throws, so keep it outside try/catch.
 */
export async function getUserFromCookie(
  allowedRoles: UserRole[]
): Promise<SessionUser> {
  const token = (await cookies()).get("token")?.value;
  const user = token ? await verifyToken(token) : null;

  if (!user) redirect("/auth/login");
  if (!allowedRoles.includes(user.userRole)) redirect(dashboards[user.userRole]);

  return user;
}
