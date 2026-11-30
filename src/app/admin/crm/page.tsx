import { redirect } from "next/navigation";
import { isBlogAdmin } from "@/lib/blog/auth";
import { AdminCrm } from "@/components/crm/AdminCrm";

export default async function AdminCrmPage() {
  if (!(await isBlogAdmin())) {
    redirect("/admin/login");
  }
  return <AdminCrm />;
}
