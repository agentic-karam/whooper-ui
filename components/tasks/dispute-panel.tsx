"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Card, Heading, Text, TextArea } from "frosted-ui";
import { AlertTriangle, Bot, Send } from "lucide-react";
import { disputeSchema, type DisputeInput } from "@/lib/shared";
import { GlassPanel } from "@/components/ui/glass-panel";
import { cn } from "@/lib/utils";

type DisputePanelProps = {
  taskId: string;
  submissionId: string;
  aiSummary?: string | null;
  onSubmit: (data: DisputeInput) => Promise<void>;
  className?: string;
};

export const DisputePanel = ({
  taskId,
  submissionId,
  aiSummary,
  onSubmit,
  className,
}: DisputePanelProps) => {
  const [summary, setSummary] = useState(aiSummary ?? "");
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DisputeInput>({
    resolver: zodResolver(disputeSchema),
    defaultValues: { reason: "" },
  });

  const handleGenerateSummary = async () => {
    setIsGeneratingSummary(true);
    try {
      const res = await fetch("/api/ai/dispute-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task_id: taskId,
          submission_id: submissionId,
          reason:
            (document.getElementById("dispute-reason") as HTMLTextAreaElement)
              ?.value ?? "",
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { summary: string };
        setSummary(data.summary);
      }
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  const handleFormSubmit = handleSubmit(async (data) => {
    await onSubmit(data);
  });

  return (
    <GlassPanel className={cn("max-w-xl", className)}>
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-rose-500/10">
            <AlertTriangle className="size-5 text-rose-400" aria-hidden />
          </div>
          <div>
            <Heading size="4" className="text-white">
              Open Dispute
            </Heading>
            <Text size="2" color="gray">
              Describe the issue for AI-assisted review
            </Text>
          </div>
        </div>

        <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Text size="2" weight="medium" className="text-white/80">
              Reason for dispute
            </Text>
            <TextArea
              id="dispute-reason"
              {...register("reason")}
              placeholder="Explain why the submission does not meet requirements…"
              rows={5}
              aria-invalid={!!errors.reason}
            />
            {errors.reason && (
              <Text size="1" color="red">
                {errors.reason.message}
              </Text>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              type="button"
              variant="soft"
              color="gray"
              size="2"
              onClick={handleGenerateSummary}
              loading={isGeneratingSummary}
              disabled={isGeneratingSummary}
              className="gap-2"
            >
              <Bot className="size-4" aria-hidden />
              Generate AI Summary
            </Button>
          </div>

          {summary && (
            <Card
              variant="soft"
              size="2"
              className="border border-[var(--whop-orange)]/20 bg-[var(--whop-orange)]/5"
            >
              <div className="flex items-start gap-2">
                <Bot
                  className="mt-0.5 size-4 shrink-0 text-[var(--whop-orange)]"
                  aria-hidden
                />
                <div>
                  <Text size="2" weight="medium" className="text-white">
                    AI Dispute Summary
                  </Text>
                  <Text size="2" color="gray" className="mt-2 leading-relaxed">
                    {summary}
                  </Text>
                </div>
              </div>
            </Card>
          )}

          <Button
            type="submit"
            variant="solid"
            color="danger"
            size="3"
            disabled={isSubmitting}
            loading={isSubmitting}
            className="self-start gap-2"
          >
            <Send className="size-4" aria-hidden />
            Submit Dispute
          </Button>
        </form>
      </div>
    </GlassPanel>
  );
};
