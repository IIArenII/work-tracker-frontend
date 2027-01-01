import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import EditUserPage from "@/clientComponents/admin/EditUser";

export default async function Page() {
  await getUserFromCookie(["admin"]);
  return <EditUserPage />;
}
