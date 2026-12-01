import { redirect } from "next/navigation";
import { isBlogAdmin } from "@/lib/blog/auth";
import { MainCrmWorkspace } from "@/components/crm/MainCrmWorkspace";

export default async function AdminCrmPage() {
  if (!(await isBlogAdmin())) {
    redirect("/admin/login");
  }
  return <MainCrmWorkspace />;
}
