import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isBlogAdmin } from "@/lib/blog/auth";
import { LeadsWorkspace } from "@/components/crm/LeadsWorkspace";

export default async function AdminCrmLeadsPage() {
  if (!(await isBlogAdmin())) {
    redirect("/admin/login");
  }
  return (
    <Suspense fallback={<div className="p-6 text-xs text-slate-500">Loading leads...</div>}>
      <LeadsWorkspace />
    </Suspense>
  );
}
