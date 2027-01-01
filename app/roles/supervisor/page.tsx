import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import DemoMode from "@/clientComponents/demo/DemoMode";
import TaskAssignmentPanel from "@/clientComponents/supervisor/TaskAssignmentPanel";

export default async function Page() {
  const user = await getUserFromCookie(["supervisor", "admin"]);
  return (
    <DemoMode isDemo={user.isDemo}>
      <TaskAssignmentPanel />
    </DemoMode>
  );
}
