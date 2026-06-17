"use client";

import { Button, Text } from "frosted-ui";
import { Bot, CheckCircle2 } from "lucide-react";
import { AIReviewPanel } from "@/components/tasks/ai-review-panel";
import { TrustScoreBadge } from "@/components/profile/trust-score-badge";
import { GlassPanel } from "@/components/ui/glass-panel";
import { StatusPill } from "@/components/ui/status-pill";
import type { AIReview, TaskStatus, TaskSubmission } from "@/lib/shared";
import { cn } from "@/lib/utils";

type SubmissionThreadProps = {
  submissions: TaskSubmission[];
  className?: string;
  embedded?: boolean;
  taskStatus: TaskStatus;
  isBusiness: boolean;
  isWorker: boolean;
  aiReviewsBySubmissionId?: Record<string, AIReview>;
  reviewingSubmissionId?: string | null;
  onRequestReview?: (submissionId: string) => void;
  onAcceptSubmission?: (submissionId: string) => void;
};

const formatTimestamp = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));

export const SubmissionThread = ({
  submissions,
  className,
  embedded = false,
  taskStatus,
  isBusiness,
  isWorker,
  aiReviewsBySubmissionId = {},
  reviewingSubmissionId = null,
  onRequestReview,
  onAcceptSubmission,
}: SubmissionThreadProps) => {
  if (!submissions.length) return null;

  const canActOnReviews = isBusiness || isWorker;

  const thread = (
    <ol className="relative flex flex-col gap-0">
      {submissions.map((submission, index) => {
        const isLast = index === submissions.length - 1;
        const aiReview = aiReviewsBySubmissionId[submission.id];

        const isReviewed =
          submission.status === "reviewed" || Boolean(aiReview);

        const canReviewWithAi =
          canActOnReviews &&
          taskStatus === "submitted" &&
          submission.status === "submitted" &&
          !isReviewed;

        const canAccept = isBusiness && isReviewed && taskStatus === "reviewed";
        const isReviewing = reviewingSubmissionId === submission.id;

        return (
          <li
            key={submission.id}
            className="relative flex gap-4 pb-8 last:pb-0"
          >
            {!isLast && (
              <span
                aria-hidden
                className="absolute left-[11px] top-7 bottom-0 w-px bg-white/10"
              />
            )}

            <span
              aria-hidden
              className={cn(
                "relative z-10 mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold",
                isLast
                  ? "border-[var(--whop-orange)] bg-[var(--whop-orange)]/15 text-[var(--whop-orange)]"
                  : "border-white/20 bg-white/5 text-white/50",
              )}
            >
              {index + 1}
            </span>

            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                {submission.worker && (
                  <>
                    <Text size="2" weight="medium" className="text-white">
                      {submission.worker.display_name ?? "Worker"}
                    </Text>
                    <TrustScoreBadge
                      score={Number(submission.worker.trust_score)}
                      size="1"
                    />
                  </>
                )}
                <StatusPill status={submission.status} />
                <Text size="1" className="text-[var(--text-muted)]">
                  {formatTimestamp(submission.created_at)}
                </Text>
              </div>

              {submission.submission_text && (
                <Text
                  size="3"
                  className="whitespace-pre-wrap text-[var(--text-secondary)]"
                >
                  {submission.submission_text}
                </Text>
              )}

              {submission.submission_url && (
                <a
                  href={submission.submission_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm text-[var(--whop-orange)] hover:underline"
                >
                  View submission →
                </a>
              )}

              {aiReview && <AIReviewPanel review={aiReview} embedded />}

              {(canReviewWithAi || canAccept) && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {canReviewWithAi && onRequestReview && (
                    <Button
                      variant="soft"
                      size="2"
                      className="gap-2"
                      loading={isReviewing}
                      disabled={isReviewing}
                      onClick={() => onRequestReview(submission.id)}
                    >
                      <Bot className="size-4" aria-hidden />
                      {isReviewing ? "Analyzing..." : "Review with AI"}
                    </Button>
                  )}

                  {canAccept && onAcceptSubmission && (
                    <Button
                      variant="solid"
                      color="green"
                      size="2"
                      className="gap-2"
                      onClick={() => onAcceptSubmission(submission.id)}
                    >
                      <CheckCircle2 className="size-4" aria-hidden />
                      Accept
                    </Button>
                  )}
                </div>
              )}

              {taskStatus === "released" && isReviewed && (
                <Text size="2" className="mt-4 text-emerald-400">
                  Paid
                </Text>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );

  if (embedded) {
    return <div className={className}>{thread}</div>;
  }

  return (
    <GlassPanel className={cn("p-6", className)} padding="none">
      {thread}
    </GlassPanel>
  );
};
