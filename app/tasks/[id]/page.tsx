"use client";

import { use } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { Heading, Text, TextArea, TextField, Button } from "frosted-ui";
import { AppShell } from "@/components/layout/app-shell";
import { TaskTimeline } from "@/components/tasks/task-timeline";
import { EscrowStatusCard } from "@/components/tasks/escrow-status-card";
import { AIReviewPanel } from "@/components/tasks/ai-review-panel";
import { PaymentReleaseButton } from "@/components/tasks/payment-release-button";
import { FundEscrowPanel } from "@/components/tasks/fund-escrow-panel";
import { DisputePanel } from "@/components/tasks/dispute-panel";
import { StatusPill } from "@/components/ui/status-pill";
import { GlassPanel } from "@/components/ui/glass-panel";
import { SkeletonCard } from "@/components/ui/skeleton-card";
import { TrustScoreBadge } from "@/components/profile/trust-score-badge";
import {
  useTask,
  useAcceptTask,
  useSubmitTask,
  useFundTask,
  useRequestAIReview,
  useReleasePayment,
  useOpenDispute,
} from "@/hooks/use-tasks";
import { useProfileStore } from "@/stores/profile-store";
import { useOptimisticStore } from "@/stores/optimistic-store";
import { createBrowserClient } from "@/lib/supabase/client";
import { useQuery } from "@tanstack/react-query";
import type { AIReview, TaskSubmission } from "@/lib/shared";
import { useState } from "react";
import { toast } from "sonner";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function TaskDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { authenticated, login } = usePrivy();
  const { activeProfile } = useProfileStore();
  const { isPending } = useOptimisticStore();
  const { data: task, isLoading } = useTask(id);
  const acceptTask = useAcceptTask();
  const submitTask = useSubmitTask();
  const fundTask = useFundTask();
  const releasePayment = useReleasePayment();
  const requestAIReview = useRequestAIReview();
  const openDispute = useOpenDispute();

  const [submissionText, setSubmissionText] = useState("");
  const [submissionUrl, setSubmissionUrl] = useState("");
  const [fundTxHash, setFundTxHash] = useState("");
  const [releaseTxHash, setReleaseTxHash] = useState("");

  const supabase = createBrowserClient();

  const { data: submission } = useQuery({
    queryKey: ["submission", id],
    queryFn: async (): Promise<TaskSubmission | null> => {
      const { data } = await supabase
        .from("task_submissions")
        .select("*")
        .eq("task_id", id)
        .maybeSingle();
      return data as TaskSubmission | null;
    },
    enabled: !!id,
  });

  const { data: aiReview } = useQuery({
    queryKey: ["ai-review", id],
    queryFn: async (): Promise<AIReview | null> => {
      const { data } = await supabase
        .from("ai_reviews")
        .select("*")
        .eq("task_id", id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      return data as AIReview | null;
    },
    enabled: !!id && !!submission,
  });

  if (isLoading) {
    return (
      <AppShell>
        <div className="mx-auto max-w-5xl px-4 py-10">
          <SkeletonCard />
        </div>
      </AppShell>
    );
  }

  if (!task) {
    return (
      <AppShell>
        <GlassPanel className="mx-auto max-w-lg p-12 text-center">
          <Heading size="5">Task not found</Heading>
        </GlassPanel>
      </AppShell>
    );
  }

  const isBusiness = activeProfile?.id === task.business_id;
  const isWorker = activeProfile?.id === task.assigned_worker_id;
  const canAccept =
    task.status === "funded" &&
    activeProfile?.role === "worker" &&
    !task.assigned_worker_id;
  const canSubmit =
    isWorker && (task.status === "accepted" || task.status === "submitted");
  const canFund = isBusiness && task.status === "open";
  const canReview =
    (isBusiness || isWorker) && task.status === "submitted" && submission;
  const canRelease = isBusiness && task.status === "reviewed" && aiReview;

  const handleAccept = () => {
    if (!authenticated) {
      login();
      return;
    }
    acceptTask.mutate(id);
  };

  const handleSubmit = () => {
    if (!submissionText && !submissionUrl) {
      toast.error("Provide submission text or URL");
      return;
    }
    submitTask.mutate({
      taskId: id,
      input: {
        submission_text: submissionText,
        submission_url: submissionUrl || undefined,
        attachments: [],
      },
    });
  };

  const handleFund = () => {
    if (!fundTxHash) {
      toast.error("Enter escrow transaction hash");
      return;
    }
    fundTask.mutate({ taskId: id, input: { escrow_tx_hash: fundTxHash } });
  };

  const criteria = Array.isArray(task.acceptance_criteria)
    ? task.acceptance_criteria
    : [];

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <StatusPill status={task.status} />
              <Text size="2" className="text-[var(--text-muted)]">
                {task.category}
              </Text>
            </div>
            <Heading size="8" className="gradient-text mb-2">
              {task.title}
            </Heading>
            {task.business && (
              <div className="flex flex-wrap items-center gap-2">
                <Text size="2" className="text-[var(--text-secondary)]">
                  Posted by {task.business.display_name}
                </Text>
                <TrustScoreBadge
                  score={Number(task.business.trust_score)}
                  size="1"
                />
              </div>
            )}
          </div>
          <div className="text-right">
            <Text size="6" weight="bold" className="text-emerald-400">
              {task.payout_amount} {task.token_symbol}
            </Text>
            <Text size="1" className="text-[var(--text-muted)]">
              on {task.chain}
            </Text>
          </div>
        </div>

        <TaskTimeline status={task.status} className="mb-8" />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <GlassPanel className="p-6" padding="none">
              <Heading size="4" className="mb-3 pb-3 text-white">
                Description
              </Heading>
              <Text
                size="3"
                className="whitespace-pre-wrap text-[var(--text-secondary)] mt-3"
              >
                {task.description}
              </Text>
            </GlassPanel>

            <GlassPanel className="p-6" padding="none">
              <Heading size="4" className="mb-3 pb-3 text-white">
                Acceptance Criteria
              </Heading>
              <ul className="flex flex-col gap-2 mt-3">
                {criteria.map((c, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                  >
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[var(--whop-orange)]" />
                    {typeof c === "string" ? c : JSON.stringify(c)}
                  </li>
                ))}
              </ul>
            </GlassPanel>

            {canSubmit && (
              <GlassPanel className="p-6">
                <Heading size="4" className="mb-4">
                  Submit Work
                </Heading>
                <div className="flex flex-col gap-4">
                  <TextArea
                    placeholder="Describe your submission..."
                    value={submissionText}
                    onChange={(e) => setSubmissionText(e.target.value)}
                    rows={5}
                  />
                  <TextField.Root>
                    <TextField.Input
                      placeholder="Submission URL (optional)"
                      value={submissionUrl}
                      onChange={(e) => setSubmissionUrl(e.target.value)}
                    />
                  </TextField.Root>
                  <Button
                    onClick={handleSubmit}
                    disabled={isPending(id, "submit") || submitTask.isPending}
                  >
                    {isPending(id, "submit") ? "Submitting..." : "Submit Work"}
                  </Button>
                </div>
              </GlassPanel>
            )}

            {submission && (
              <GlassPanel className="p-6">
                <Heading size="4" className="mb-3">
                  Worker Submission
                </Heading>
                <Text size="3" className="text-white/70">
                  {submission.submission_text}
                </Text>
                {submission.submission_url && (
                  <a
                    href={submission.submission_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block cursor-pointer text-sm text-[var(--whop-orange)] hover:underline"
                  >
                    View submission →
                  </a>
                )}
              </GlassPanel>
            )}

            {aiReview && <AIReviewPanel review={aiReview} />}

            {(isBusiness || isWorker) &&
              task.status === "disputed" &&
              submission && (
                <DisputePanel
                  taskId={id}
                  submissionId={submission.id}
                  onSubmit={async (data) => {
                    await openDispute.mutateAsync({ taskId: id, input: data });
                  }}
                />
              )}
          </div>

          <div className="flex flex-col gap-6">
            <EscrowStatusCard
              amount={Number(task.payout_amount)}
              tokenSymbol={task.token_symbol}
              status={
                task.status === "released"
                  ? "released"
                  : task.escrow_tx_hash
                    ? "escrowed"
                    : "pending_escrow"
              }
              escrowTxHash={task.escrow_tx_hash}
            />

            {canFund && (
              <FundEscrowPanel
                amount={task.payout_amount}
                tokenSymbol={task.token_symbol}
                chain={task.chain}
                fundTxHash={fundTxHash}
                onFundTxHashChange={setFundTxHash}
                onConfirm={handleFund}
                isPending={isPending(id, "fund") || fundTask.isPending}
              />
            )}

            {canAccept && (
              <Button
                size="3"
                onClick={handleAccept}
                disabled={isPending(id, "accept") || acceptTask.isPending}
                className="w-full"
              >
                {isPending(id, "accept") ? "Accepting..." : "Accept Task"}
              </Button>
            )}

            {canReview && submission && (
              <Button
                variant="soft"
                onClick={() => requestAIReview.mutate(id)}
                disabled={requestAIReview.isPending}
                className="w-full"
              >
                {requestAIReview.isPending
                  ? "Analyzing..."
                  : "Request AI Review"}
              </Button>
            )}

            {canRelease && (
              <GlassPanel className="p-6">
                <Heading size="4" className="mb-3">
                  Release Payment
                </Heading>
                <Text size="2" className="mb-4 text-white/50">
                  Send payment to worker wallet, then paste the release tx hash.
                </Text>
                <TextField.Root className="mb-4">
                  <TextField.Input
                    placeholder="0x..."
                    value={releaseTxHash}
                    onChange={(e) => setReleaseTxHash(e.target.value)}
                  />
                </TextField.Root>
                <PaymentReleaseButton
                  disabled={!releaseTxHash}
                  onRelease={async () => {
                    if (!releaseTxHash) return;
                    await releasePayment.mutateAsync({
                      taskId: id,
                      input: { release_tx_hash: releaseTxHash },
                    });
                  }}
                />
              </GlassPanel>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
