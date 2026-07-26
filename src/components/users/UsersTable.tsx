"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { useAuth } from "@/context/AuthContext";
import { useDeleteUser, useUpdateUserRole, useUpdateUserStatus } from "@/hooks/use-users";
import { extractErrorMessage } from "@/lib/api-client";
import { ROLE_LABELS, ROLE_OPTIONS } from "@/lib/constants";
import type { Role, User } from "@/types";

export function UsersTable({ users }: { users: User[] }) {
  const { user: currentUser } = useAuth();
  const updateRole = useUpdateUserRole();
  const updateStatus = useUpdateUserStatus();
  const deleteUser = useDeleteUser();
  const [pendingDelete, setPendingDelete] = useState<User | null>(null);

  async function handleRoleChange(id: string, role: string | null) {
    if (!role) return;
    try {
      await updateRole.mutateAsync({ id, role: role as Role });
      toast.success("Role updated");
    } catch (err) {
      toast.error(extractErrorMessage(err));
    }
  }

  async function handleStatusToggle(user: User) {
    try {
      await updateStatus.mutateAsync({ id: user.id, isActive: !user.isActive });
      toast.success(user.isActive ? "User deactivated" : "User activated");
    } catch (err) {
      toast.error(extractErrorMessage(err));
    }
  }

  async function handleDelete() {
    if (!pendingDelete) return;
    try {
      await deleteUser.mutateAsync(pendingDelete.id);
      toast.success("User deleted");
    } catch (err) {
      toast.error(extractErrorMessage(err));
    } finally {
      setPendingDelete(null);
    }
  }

  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => {
            const isSelf = user.id === currentUser?.id;
            return (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{user.name}</TableCell>
                <TableCell className="text-muted-foreground">{user.email}</TableCell>
                <TableCell>
                  {isSelf ? (
                    <Badge variant="secondary">{ROLE_LABELS[user.role]}</Badge>
                  ) : (
                    <Select value={user.role} onValueChange={(role) => handleRoleChange(user.id, role)}>
                      <SelectTrigger size="sm" className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {ROLE_OPTIONS.map((role) => (
                          <SelectItem key={role} value={role}>
                            {ROLE_LABELS[role]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </TableCell>
                <TableCell>
                  <Badge variant={user.isActive ? "secondary" : "outline"}>
                    {user.isActive ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell className="space-x-2 text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={isSelf}
                    onClick={() => handleStatusToggle(user)}
                  >
                    {user.isActive ? "Deactivate" : "Activate"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-destructive"
                    disabled={isSelf}
                    onClick={() => setPendingDelete(user)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title="Delete user?"
        description={`This will permanently delete "${pendingDelete?.name}". This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
      />
    </div>
  );
}
