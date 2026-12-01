"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  FileText,
  PencilLine,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Calendar,
  PhoneCall,
  Users,
  UserCheck,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

export function AdminHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sparklines_admin_sidebar_collapsed");
      if (saved === "true") setCollapsed(true);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const root = document.querySelector(".blog-admin");
    if (!root) return;
    if (collapsed) root.classList.add("sidebar-collapsed");
    else root.classList.remove("sidebar-collapsed");
    try {
      localStorage.setItem("sparklines_admin_sidebar_collapsed", String(collapsed));
    } catch {
      // ignore
    }
  }, [collapsed]);

  const logout = async () => {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/session", { method: "DELETE" });
      if (!response.ok) throw new Error();
      router.replace("/admin/login");
      router.refresh();
    } catch {
      setError("Could not sign out. Try again.");
      setBusy(false);
    }
  };

  const navLinks = [
    { href: "/admin/crm", label: "CRM", icon: PhoneCall, active: pathname === "/admin/crm" },
    { href: "/admin/crm/asad", label: "Asad", icon: UserCheck, active: pathname?.startsWith("/admin/crm/asad") },
    { href: "/admin/crm/saif", label: "Saif", icon: UserCheck, active: pathname?.startsWith("/admin/crm/saif") },
    { href: "/admin/crm/leads", label: "Leads", icon: Users, active: pathname?.startsWith("/admin/crm/leads") },
    { href: "/admin/blogs", label: "Posts", icon: FileText, active: pathname === "/admin/blogs" },
    { href: "/admin/blogs/new", label: "New Post", icon: PencilLine, active: pathname === "/admin/blogs/new" },
    { href: "/admin/calendar", label: "Calendar", icon: Calendar, active: pathname === "/admin/calendar" },
  ];

  return (
    <>
      {/* Mobile-only compact menu trigger (no desktop top navbar) */}
      <div className="admin-mobile-trigger-bar">
        <button
          className="publishing-nav-toggle"
          aria-label="Open navigation"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={20} />
        </button>
        <Link href="/admin/crm" className="admin-mobile-logo">
          <img src="/logo.png" alt="Sparklines Studio" />
        </Link>
      </div>

      <aside className={`publishing-navigation${mobileOpen ? " is-open" : ""}${collapsed ? " is-collapsed" : ""}`}>
        <div className="sidebar-top-row">
          <Link className="admin-logo" href="/admin/crm" title="Sparklines Studio">
            {collapsed ? (
              <span className="admin-logo-mark">S</span>
            ) : (
              <img src="/logo.png" alt="Sparklines Studio" className="admin-logo-img" />
            )}
          </Link>

          <button
            type="button"
            className="sidebar-collapse-btn"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((c) => !c)}
          >
            {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
          </button>

          <button
            type="button"
            className="publishing-nav-close"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav>
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                aria-current={item.active ? "page" : undefined}
                href={item.href}
                title={item.label}
                onClick={() => setMobileOpen(false)}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <Link href="/blog" target="_blank" title="Live Site">
            <ExternalLink size={17} />
            <span>Live Site</span>
          </Link>
        </nav>

        <footer>
          <button type="button" disabled={busy} onClick={() => void logout()} title="Sign out">
            <LogOut size={16} />
            <span>{busy ? "Signing out…" : "Sign out"}</span>
          </button>
        </footer>
      </aside>

      {error && (
        <p className="admin-error" role="alert">
          {error}
        </p>
      )}
    </>
  );
}
