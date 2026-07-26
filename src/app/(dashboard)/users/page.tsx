"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Users as UsersIcon } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Loader } from "@/components/common/Loader";
import { EmptyState } from "@/components/common/EmptyState";
import { Pagination } from "@/components/common/Pagination";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UsersTable } from "@/components/users/UsersTable";
import { useUsers } from "@/hooks/use-users";
import { useAuth } from "@/context/AuthContext";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { ROLE_LABELS, ROLE_OPTIONS } from "@/lib/constants";
import type { Role } from "@/types";

export default function UsersPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<Role | "all">("all");
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebouncedValue(search);

  useEffect(() => {
    if (user && user.role !== "admin") {
      router.replace("/dashboard");
    }
  }, [user, router]);
// test
  const { data, isLoading, isError } = useUsers({
    page,
    limit: 10,
    search: debouncedSearch || undefined,
    role: role === "all" ? undefined : role,
  });

  if (user && user.role !== "admin") {
    return null;
  }

  return (
    <div>
      <PageHeader title="Users" description="Manage roles and account access across the workspace." />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search users..."
            className="pl-9"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <Select
          value={role}
          onValueChange={(v) => {
            setRole(v as Role | "all");
            setPage(1);
          }}
        >
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All roles</SelectItem>
            {ROLE_OPTIONS.map((r) => (
              <SelectItem key={r} value={r}>
                {ROLE_LABELS[r]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading && (
        <div className="flex justify-center py-24">
          <Loader label="Loading users..." />
        </div>
      )}

      {isError && (
        <p className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Couldn&apos;t load users. Please try again shortly.
        </p>
      )}

      {data && data.users.length === 0 && (
        <EmptyState icon={UsersIcon} title="No users found" description="Try adjusting your search or filters." />
      )}

      {data && data.users.length > 0 && (
        <>
          <UsersTable users={data.users} />
          <Pagination pagination={data.pagination} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
