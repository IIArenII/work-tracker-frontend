import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import UserForm from "@/clientComponents/admin/UserForm";

export default async function Page() {
  await getUserFromCookie(["admin"]);
  return <UserForm mode="create" />;
}
