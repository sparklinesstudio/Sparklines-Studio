import "@/components/blog/journal.css";
import "@/components/blog/widgets.css";
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <div className="studio-journal">{children}</div>;
}
