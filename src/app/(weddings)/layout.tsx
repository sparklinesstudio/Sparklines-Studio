import { WeddingShell } from "@/components/weddings/WeddingShell";

export default function WeddingLayout({ children }: { children: React.ReactNode }) {
  return <WeddingShell>{children}</WeddingShell>;
}
