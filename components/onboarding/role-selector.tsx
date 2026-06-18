"use client";

import { useState } from "react";
import { Dialog, Heading, Text } from "frosted-ui";
import { Briefcase, Building2 } from "lucide-react";
import type { UserRole } from "@/lib/shared";
import { APP_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

type RoleSelectorProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (role: UserRole) => Promise<void>;
};

const roles: {
  value: UserRole;
  label: string;
  description: string;
  icon: React.ReactNode;
}[] = [
  {
    value: "business",
    label: "Business",
    description: "Post tasks, fund escrow, and hire skilled workers",
    icon: <Building2 className="size-6" aria-hidden />,
  },
  {
    value: "worker",
    label: "Worker",
    description: "Browse tasks, submit work, and earn on-chain",
    icon: <Briefcase className="size-6" aria-hidden />,
  },
];

export const RoleSelector = ({
  open,
  onOpenChange,
  onSelect,
}: RoleSelectorProps) => {
  const [selected, setSelected] = useState<UserRole | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConfirm = async () => {
    if (!selected) return;
    setIsSubmitting(true);
    try {
      await onSelect(selected);
      onOpenChange(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRoleKeyDown = (e: React.KeyboardEvent, currentRole: UserRole) => {
    const currentIndex = roles.findIndex((r) => r.value === currentRole);

    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = roles[(currentIndex + 1) % roles.length];
      setSelected(next.value);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = roles[(currentIndex - 1 + roles.length) % roles.length];
      setSelected(prev.value);
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      setSelected(currentRole);
    }
  };

  const handleGroupKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && selected && !isSubmitting) {
      e.preventDefault();
      handleConfirm();
    }
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (next) onOpenChange(true);
      }}
    >
      <Dialog.Content size="3" className="max-w-md overflow-hidden">
        <Dialog.Title size="5" className="text-white">
          Choose your role
        </Dialog.Title>
        <Dialog.Description color="gray" className="mt-1">
          Select how you want to use {APP_NAME}. You can change this later in
          settings.
        </Dialog.Description>

        <div
          className="mt-6 flex flex-col gap-3"
          role="radiogroup"
          aria-label="Account role"
          onKeyDown={handleGroupKeyDown}
        >
          {roles.map((role) => {
            const isSelected = selected === role.value;
            return (
              <button
                key={role.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                tabIndex={
                  isSelected || (!selected && role.value === roles[0].value)
                    ? 0
                    : -1
                }
                onClick={() => setSelected(role.value)}
                onKeyDown={(e) => handleRoleKeyDown(e, role.value)}
                disabled={isSubmitting}
                className={cn(
                  "group relative cursor-pointer overflow-hidden rounded-xl border p-4 text-left transition-colors",
                  isSelected
                    ? "border-[var(--whop-orange)]/30 bg-[var(--whop-orange)]/12 ring-1 ring-[var(--whop-orange)]/25"
                    : "border-white/10 bg-white/[0.04] hover:border-[var(--whop-orange)]/25 hover:bg-white/[0.06]",
                )}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "flex size-12 items-center justify-center rounded-xl border transition-colors",
                      isSelected
                        ? "border-[var(--whop-orange)]/30 bg-[var(--whop-orange)]/10 text-[var(--whop-orange)]"
                        : "border-white/10 bg-[var(--bg-secondary)] text-[var(--text-secondary)] group-hover:border-[var(--whop-orange)]/20 group-hover:text-white",
                    )}
                  >
                    {role.icon}
                  </div>
                  <div>
                    <Heading size="3" className="text-white">
                      {role.label}
                    </Heading>
                    <Text size="2" color="gray" className="mt-1">
                      {role.description}
                    </Text>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!selected || isSubmitting}
            aria-disabled={!selected || isSubmitting}
            className={cn(
              "rounded-lg px-6 py-2.5 text-sm font-medium transition-colors",
              selected
                ? "cursor-pointer bg-[var(--whop-orange)] text-white hover:bg-[var(--whop-orange-hover)]"
                : "cursor-not-allowed bg-white/10 text-white/40",
            )}
          >
            {isSubmitting ? "Saving…" : "Continue"}
          </button>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
};
