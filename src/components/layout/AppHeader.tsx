"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutGrid, LogOut, Menu } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ROLE_LABELS } from "@/lib/constants";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SidebarNav } from "./SidebarNav";

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function AppHeader() {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-4 md:px-6">
      <div className="flex items-center gap-2 md:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon" aria-label="Open navigation">
                <Menu className="h-5 w-5" />
              </Button>
            }
          />
          <SheetContent side="left" className="w-64 p-0">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-6 py-5"
              onClick={() => setMobileOpen(false)}
            >
              <LayoutGrid className="h-5 w-5 text-primary" />
              <span className="font-semibold">PMS</span>
            </Link>
            <SidebarNav onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>
        <span className="font-semibold">PMS</span>
      </div>

      <div className="hidden md:block" />

      {user && (
        <div className="flex items-center gap-2 px-2">
          <Avatar className="h-8 w-8">
            <AvatarFallback>{initials(user.name)}</AvatarFallback>
          </Avatar>
          <div className="hidden flex-col sm:flex">
            <span className="text-sm font-medium leading-tight">{user.name}</span>
            <span className="text-xs leading-tight text-muted-foreground">{user.email}</span>
          </div>
          <Badge variant="secondary" className="hidden sm:inline-flex">
            {ROLE_LABELS[user.role]}
          </Badge>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Log out"
            title="Log out"
            onClick={() => logout()}
          >
            <LogOut className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      )}
    </header>
  );
}
