import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { SidebarNav } from "./SidebarNav";

export function AppSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r bg-background md:flex md:flex-col">
      <Link href="/dashboard" className="flex items-center gap-2 px-6 py-5">
        <LayoutGrid className="h-5 w-5 text-primary" />
        <span className="font-semibold">PMS</span>
      </Link>
      <SidebarNav />
    </aside>
  );
}
