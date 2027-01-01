import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import TaskAssignmentPanel from "@/clientComponents/supervisor/TaskAssignmentPanel";

export default async function Page() {
  await getUserFromCookie(["supervisor", "admin"]);
  return <TaskAssignmentPanel />;
}
