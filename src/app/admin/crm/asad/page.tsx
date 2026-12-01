import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isBlogAdmin } from "@/lib/blog/auth";
import { CallerWorkspace } from "@/components/crm/CallerWorkspace";

export default async function AsadCrmPage() {
  if (!(await isBlogAdmin())) {
    redirect("/admin/login");
  }
  return (
    <Suspense fallback={<div className="p-6 text-xs text-slate-500">Loading Asad&apos;s desk...</div>}>
      <CallerWorkspace caller="asad" />
    </Suspense>
  );
}
