import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 items-center justify-center bg-muted/40 px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Project Management System</h1>
          <p className="mt-1 text-sm text-muted-foreground">Plan, assign, and track work with your team.</p>
        </div>
        {children}
      </div>
    </div>
  );
}
