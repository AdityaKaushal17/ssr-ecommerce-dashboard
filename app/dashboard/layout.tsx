import DashboardLayout from "@/components/DashboardLayout";
import { requireAuth } from "@/lib/auth";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAuth();
  return <DashboardLayout>{children}</DashboardLayout>;
}
