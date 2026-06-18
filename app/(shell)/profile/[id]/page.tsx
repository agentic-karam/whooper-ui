"use client";

import { use } from "react";
import { Heading, Text } from "frosted-ui";
import { SkillDNA } from "@/components/profile/skill-dna";
import { TrustScoreBadge } from "@/components/profile/trust-score-badge";
import { BackButton } from "@/components/ui/back-button";
import { GlassPanel } from "@/components/ui/glass-panel";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { ScoreRing } from "@/components/ui/score-ring";
import { useProfile, useSkillScores } from "@/hooks/use-profiles";
import { createBrowserClient } from "@/lib/supabase/client";
import { useQuery } from "@tanstack/react-query";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function ProfilePage({ params }: PageProps) {
  const { id } = use(params);
  const { data: profile, isLoading } = useProfile(id);
  const { data: skills = [] } = useSkillScores(id);

  const { data: avgScore = 0 } = useQuery({
    queryKey: ["profile-avg-score", id],
    queryFn: async () => {
      const supabase = createBrowserClient();
      const { data: submissions } = await supabase
        .from("task_submissions")
        .select("task_id")
        .eq("worker_id", id);

      if (!submissions?.length) return 0;

      const taskIds = submissions.map((s) => s.task_id);
      const { data: reviews } = await supabase
        .from("ai_reviews")
        .select("quality_score")
        .in("task_id", taskIds);

      if (!reviews?.length) return 0;
      return (
        reviews.reduce((s, r) => s + Number(r.quality_score), 0) /
        reviews.length
      );
    },
    enabled: !!id && profile?.role === "worker",
  });

  const { data: completedCount = 0 } = useQuery({
    queryKey: ["profile-completed", id],
    queryFn: async () => {
      const supabase = createBrowserClient();
      const { count } = await supabase
        .from("tasks")
        .select("*", { count: "exact", head: true })
        .eq("assigned_worker_id", id)
        .eq("status", "released");
      return count ?? 0;
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <BackButton className="mb-6" />
        <div className="h-48 animate-pulse rounded-2xl bg-white/5" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <BackButton className="mb-6" />
        <GlassPanel className="max-w-lg p-12 text-center">
          <Heading size="5">Profile not found</Heading>
        </GlassPanel>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <BackButton className="mb-6" />
        <GlassPanel className="mb-8 p-8">
          <div className="flex flex-wrap items-start gap-6">
            {profile.avatar_url && (
              <img
                src={profile.avatar_url}
                alt=""
                className="size-20 rounded-2xl border border-white/10 object-cover"
              />
            )}
            <div className="flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-3">
                <Heading size="7">
                  {profile.display_name ?? "Anonymous"}
                </Heading>
                <TrustScoreBadge score={Number(profile.trust_score)} />
              </div>
              <Text size="2" className="mb-3 capitalize text-white/45">
                {profile.role}
              </Text>
              {profile.bio && (
                <Text size="3" className="text-white/65">
                  {profile.bio}
                </Text>
              )}
              <Text size="1" className="mt-4 font-mono text-white/35">
                {profile.wallet_address}
              </Text>
            </div>
          </div>
        </GlassPanel>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <GlassPanel className="p-6 text-center">
            <AnimatedCounter
              value={completedCount}
              className="text-2xl font-bold"
            />
            <Text size="2" className="text-white/50">
              Completed Tasks
            </Text>
          </GlassPanel>
          {profile.role === "worker" && (
            <GlassPanel className="p-6 flex flex-col items-center">
              <ScoreRing
                score={Math.round(avgScore)}
                label="Avg AI Score"
                size={80}
              />
            </GlassPanel>
          )}
          <GlassPanel className="p-6 text-center">
            <AnimatedCounter
              value={
                profile.role === "worker"
                  ? Number(profile.total_earned)
                  : Number(profile.total_spent)
              }
              prefix="$"
              className="text-2xl font-bold text-emerald-400"
            />
            <Text size="2" className="text-white/50">
              {profile.role === "worker" ? "Total Earned" : "Total Spent"}
            </Text>
          </GlassPanel>
        </div>

        {profile.role === "worker" && skills.length > 0 && (
          <SkillDNA skills={skills} />
        )}

        {Number(profile.trust_score) >= 90 && (
          <GlassPanel className="mt-6 p-4 text-center">
            <Text size="2" className="text-amber-400">
              🏆 Top Rated {profile.role === "worker" ? "Worker" : "Business"}
            </Text>
          </GlassPanel>
        )}
      </div>
  );
}
