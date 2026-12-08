import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "rt_admin_session";
export const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@rudrotraders.com";
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Rudro@2026";

export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get(ADMIN_COOKIE_NAME);
    return session?.value === "authenticated";
  } catch {
    return false;
  }
}
