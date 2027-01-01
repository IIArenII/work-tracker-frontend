import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import DemoMode from "@/clientComponents/demo/DemoMode";
import AdminDashboard from "@/clientComponents/admin/AdminDashboard";

export default async function Page() {
  const user = await getUserFromCookie(["admin"]);
  return (
    <DemoMode isDemo={user.isDemo}>
      <AdminDashboard adminName={user.fullname || "Admin"} />
    </DemoMode>
  );
}
