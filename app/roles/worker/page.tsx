import { getUserFromCookie } from "@/helperFunctions/getUserFromCookie";
import WorkerDashboard from "@/clientComponents/worker/WorkerDashboard";

export default async function Page() {
  const user = await getUserFromCookie(["worker"]);
  return <WorkerDashboard workerName={user.fullname || "Worker"} />;
}
