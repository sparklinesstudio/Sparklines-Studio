import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isBlogAdmin } from "@/lib/blog/auth";
import { DialerWorkspace } from "@/components/crm/DialerWorkspace";

export default async function AdminCrmPage() {
  if (!(await isBlogAdmin())) {
    redirect("/admin/login");
  }
  return (
    <Suspense fallback={<div className="p-6 text-xs text-slate-500">Loading dialer...</div>}>
      <DialerWorkspace />
    </Suspense>
  );
}
