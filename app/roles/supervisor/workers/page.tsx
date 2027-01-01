import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import EmployeesPage from "@/clientComponents/supervisor/EmployeePage";

export default async function Page() {
  await getUserFromCookie(["supervisor", "admin"]);
  return <EmployeesPage />;
}
