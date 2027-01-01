import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import WorkerTaskList from "@/clientComponents/worker/WorkerTaskList";

export default async function WorkerTasksPage() {
  await getUserFromCookie(["worker"]);
  return (
    <main className="p-6 sm:p-10 lg:p-16 bg-[#fafafa] min-h-screen">
      <WorkerTaskList />
    </main>
  );
}
