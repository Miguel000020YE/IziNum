import { redirect } from "next/navigation";
import { requireUser } from "@/lib/supabase";
import { DashProvider } from "@/components/dash/DashContext";
import DashShell from "@/components/dash/DashShell";

export const dynamic = "force-dynamic";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  if (!user) redirect("/login");
  return (
    <DashProvider>
      <DashShell>{children}</DashShell>
    </DashProvider>
  );
}
