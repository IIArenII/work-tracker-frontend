import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import DemoMode from "@/clientComponents/demo/DemoMode";
import UserList from "@/clientComponents/admin/UserList";

export default async function Page() {
  const user = await getUserFromCookie(["admin"]);
  return (
    <DemoMode isDemo={user.isDemo}>
      <UserList />
    </DemoMode>
  );
}
