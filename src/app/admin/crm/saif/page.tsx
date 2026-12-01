import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isBlogAdmin } from "@/lib/blog/auth";
import { CallerWorkspace } from "@/components/crm/CallerWorkspace";

export default async function SaifCrmPage() {
  if (!(await isBlogAdmin())) {
    redirect("/admin/login");
  }
  return (
    <Suspense fallback={<div className="p-6 text-xs text-slate-500">Loading Saif&apos;s desk...</div>}>
      <CallerWorkspace caller="saif" />
    </Suspense>
  );
}
