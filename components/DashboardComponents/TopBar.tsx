import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Topbar() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-border px-6">
      <span className="text-sm text-muted-foreground">Dashboard</span>

      <Button size="sm" variant="outline" asChild>
        <Link href="/">Logout</Link>
      </Button>
    </header>
  );
}
