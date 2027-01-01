import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import DemoMode from "@/clientComponents/demo/DemoMode";
import WorkerDashboard from "@/clientComponents/worker/WorkerDashboard";

export default async function Page() {
  const user = await getUserFromCookie(["worker"]);
  return (
    <DemoMode isDemo={user.isDemo}>
      <WorkerDashboard workerName={user.fullname || "Worker"} />
    </DemoMode>
  );
}
