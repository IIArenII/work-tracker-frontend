import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import UserList from "@/clientComponents/admin/UserList";

export default async function Page() {
  await getUserFromCookie(["admin"]);
  return <UserList />;
}
