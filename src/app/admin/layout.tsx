import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "@/components/blog/admin.css";

const montserrat = Montserrat({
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
    <div className={`blog-admin ${montserrat.className}`} style={{ colorScheme: "light" }}>
      {children}
    </div>
  );
}
