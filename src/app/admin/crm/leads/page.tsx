import { redirect } from "next/navigation";
import { isBlogAdmin } from "@/lib/blog/auth";
import { LeadsWorkspace } from "@/components/crm/LeadsWorkspace";

export default async function AdminCrmLeadsPage() {
  if (!(await isBlogAdmin())) {
    redirect("/admin/login");
  }
  return <LeadsWorkspace />;
}
