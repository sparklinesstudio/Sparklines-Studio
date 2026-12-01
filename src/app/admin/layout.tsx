import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/components/blog/admin.css";
import "@/components/blog/admin-workspace.css";
import "@/components/blog/widgets.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Admin | Sparklines Studio",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`blog-admin ${inter.className}`} style={{ colorScheme: "light" }}>
      {children}
    </div>
  );
}
