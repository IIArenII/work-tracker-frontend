import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import DemoMode from "@/clientComponents/demo/DemoMode";
import EditUserPage from "@/clientComponents/admin/EditUser";

export default async function Page() {
  const user = await getUserFromCookie(["admin"]);
  return (
    <DemoMode isDemo={user.isDemo}>
      <EditUserPage />
    </DemoMode>
  );
}
