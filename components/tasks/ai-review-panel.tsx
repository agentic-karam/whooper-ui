"use client";

import { Badge, Card, Heading, Text } from "frosted-ui";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import type { AIReview, BusinessRecommendation } from "@/lib/shared";
import { ScoreRing } from "@/components/ui/score-ring";
import { GlassPanel } from "@/components/ui/glass-panel";
import { cn } from "@/lib/utils";

type AIReviewPanelProps = {
  review: AIReview;
  className?: string;
  embedded?: boolean;
};

const recommendationConfig: Record<
  BusinessRecommendation,
  {
    label: string;
    color: "success" | "warning" | "danger" | "orange";
    icon: React.ReactNode;
  }
> = {
  approve: {
    label: "Approve",
    color: "success",
    icon: <CheckCircle2 className="size-4" aria-hidden />,
  },
  request_revision: {
    label: "Request Revision",
    color: "warning",
    icon: <AlertTriangle className="size-4" aria-hidden />,
  },
  reject: {
    label: "Reject",
    color: "danger",
    icon: <XCircle className="size-4" aria-hidden />,
  },
  dispute: {
    label: "Dispute",
    color: "orange",
    icon: <AlertTriangle className="size-4" aria-hidden />,
  },
};

export const AIReviewPanel = ({
  review,
  className,
  embedded = false,
}: AIReviewPanelProps) => {
  const recommendation = review.business_recommendation
    ? recommendationConfig[review.business_recommendation]
    : null;

  const content = (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <Heading size="4" className="text-white">
          AI Review
        </Heading>
        {recommendation && (
          <Badge
            variant="soft"
            color={recommendation.color}
            size="2"
            className="gap-1.5"
          >
            {recommendation.icon}
            {recommendation.label}
          </Badge>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-8 sm:justify-start">
        <ScoreRing score={review.quality_score} label="Quality" size={110} />
        <ScoreRing
          score={review.fraud_score}
          label="Fraud Risk"
          size={110}
          invertColors
        />
      </div>

      <Card variant="ghost" size="2" className="bg-white/[0.03]">
        <div className="flex items-center gap-2">
          {review.requirements_met ? (
            <CheckCircle2 className="size-5 text-emerald-400" aria-hidden />
          ) : (
            <XCircle className="size-5 text-rose-400" aria-hidden />
          )}
          <Text size="2" weight="medium" className="text-white">
            {review.requirements_met
              ? "All requirements met"
              : "Requirements not fully met"}
          </Text>
        </div>
      </Card>

      {review.checklist.length > 0 && (
        <div className="flex flex-col gap-2">
          <Text size="2" weight="medium" className="text-white/80">
            Checklist
          </Text>
          <ul className="flex flex-col gap-2" role="list">
            {review.checklist.map((item, index) => (
              <li
                key={index}
                className={cn(
                  "flex items-start gap-3 rounded-lg border px-3 py-2.5",
                  item.met
                    ? "border-emerald-500/20 bg-emerald-500/5"
                    : "border-rose-500/20 bg-rose-500/5",
                )}
              >
                {item.met ? (
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-emerald-400"
                    aria-hidden
                  />
                ) : (
                  <XCircle
                    className="mt-0.5 size-4 shrink-0 text-rose-400"
                    aria-hidden
                  />
                )}
                <div className="min-w-0">
                  <Text size="2" className="text-white/90">
                    {item.criterion}
                  </Text>
                  {item.evidence && (
                    <Text size="1" color="gray" className="mt-0.5">
                      {item.evidence}
                    </Text>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {review.summary && (
        <div className="flex flex-col gap-2">
          <Text size="2" weight="medium" className="text-white/80">
            Summary
          </Text>
          <Text size="2" color="gray" className="leading-relaxed">
            {review.summary}
          </Text>
        </div>
      )}

      {review.suggested_revision_request && (
        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
          <Text size="1" weight="medium" className="text-amber-400">
            Suggested Revision
          </Text>
          <Text size="2" color="gray" className="mt-1">
            {review.suggested_revision_request}
          </Text>
        </div>
      )}
    </div>
  );

  if (embedded) {
    return (
      <div
        className={cn(
          "mt-4 rounded-lg border border-white/10 bg-white/[0.02] p-4",
          className,
        )}
      >
        {content}
      </div>
    );
  }

  return <GlassPanel className={className}>{content}</GlassPanel>;
};
