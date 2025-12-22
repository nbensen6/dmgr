import { redirect } from "next/navigation";

export default async function PlannerBuildRedirect({
  params,
}: {
  params: Promise<{ buildId: string }>;
}) {
  const { buildId } = await params;
  redirect(`/bg3/planner/${buildId}`);
}
