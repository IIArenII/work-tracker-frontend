import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import DemoMode from "@/clientComponents/demo/DemoMode";
import WorkerTaskList from "@/clientComponents/worker/WorkerTaskList";

export default async function WorkerTasksPage() {
  const user = await getUserFromCookie(["worker"]);
  return (
    <main className="p-6 sm:p-10 lg:p-16 bg-[#fafafa] min-h-screen">
      <DemoMode isDemo={user.isDemo}>
        <WorkerTaskList />
      </DemoMode>
    </main>
  );
}
