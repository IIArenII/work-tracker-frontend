import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import DemoMode from "@/clientComponents/demo/DemoMode";
import EmployeesPage from "@/clientComponents/supervisor/EmployeePage";

export default async function Page() {
  const user = await getUserFromCookie(["supervisor", "admin"]);
  return (
    <DemoMode isDemo={user.isDemo}>
      <EmployeesPage />
    </DemoMode>
  );
}
