import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import TaskList from "@/clientComponents/supervisor/TaskList";

export default async function Page() {
  await getUserFromCookie(["supervisor", "admin"]);
  return <TaskList />;
}
