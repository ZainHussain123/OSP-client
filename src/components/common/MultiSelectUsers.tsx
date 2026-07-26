"use client";

import { Check, ChevronsUpDown, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { UserRef } from "@/types";

export function MultiSelectUsers({
  users,
  selectedIds,
  onChange,
  placeholder = "Select members...",
}: {
  users: UserRef[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  placeholder?: string;
}) {
  const selectedUsers = users.filter((u) => selectedIds.includes(u.id));

  function toggle(id: string) {
    onChange(selectedIds.includes(id) ? selectedIds.filter((sid) => sid !== id) : [...selectedIds, id]);
  }

  return (
    <div className="space-y-2">
      <Popover>
        <PopoverTrigger
          render={
            <Button variant="outline" className="w-full justify-between font-normal">
              {selectedIds.length > 0 ? `${selectedIds.length} selected` : placeholder}
              <ChevronsUpDown className="h-4 w-4 opacity-50" />
            </Button>
          }
        />
        <PopoverContent className="w-(--anchor-width) max-h-64 overflow-y-auto p-1">
          {users.map((u) => {
            const checked = selectedIds.includes(u.id);
            return (
              <button
                type="button"
                key={u.id}
                onClick={() => toggle(u.id)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm hover:bg-muted",
                  checked && "bg-muted"
                )}
              >
                <span
                  className={cn(
                    "flex h-4 w-4 items-center justify-center rounded-sm border",
                    checked ? "border-primary bg-primary text-primary-foreground" : "border-input"
                  )}
                >
                  {checked && <Check className="h-3 w-3" />}
                </span>
                <span className="truncate">{u.name}</span>
                <span className="ml-auto truncate text-xs text-muted-foreground">{u.email}</span>
              </button>
            );
          })}
          {users.length === 0 && <p className="px-2 py-3 text-sm text-muted-foreground">No users found</p>}
        </PopoverContent>
      </Popover>
      {selectedUsers.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {selectedUsers.map((u) => (
            <Badge key={u.id} variant="secondary" className="gap-1 pr-1">
              {u.name}
              <button type="button" onClick={() => toggle(u.id)} aria-label={`Remove ${u.name}`}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
