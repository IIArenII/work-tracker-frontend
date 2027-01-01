import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import DemoMode from "@/clientComponents/demo/DemoMode";
import TaskList from "@/clientComponents/supervisor/TaskList";

export default async function Page() {
  const user = await getUserFromCookie(["supervisor", "admin"]);
  return (
    <DemoMode isDemo={user.isDemo}>
      <TaskList />
    </DemoMode>
  );
}
