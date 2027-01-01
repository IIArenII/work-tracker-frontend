import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import DemoMode from "@/clientComponents/demo/DemoMode";
import UserForm from "@/clientComponents/admin/UserForm";

export default async function Page() {
  const user = await getUserFromCookie(["admin"]);
  return (
    <DemoMode isDemo={user.isDemo}>
      <UserForm mode="create" />
    </DemoMode>
  );
}
