import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import AdminDashboard from "@/clientComponents/admin/AdminDashboard";

export default async function Page() {
  const user = await getUserFromCookie(["admin"]);
  return <AdminDashboard adminName={user.fullname || "Admin"} />;
}
