'use client'

import { Badge, Heading, Progress, Text } from 'frosted-ui'
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts'
import type { SkillScore } from '@/lib/shared'
import { GlassPanel } from '@/components/ui/glass-panel'
import { cn } from '@/lib/utils'

type SkillDNAProps = {
  skills: SkillScore[]
  className?: string
  compact?: boolean
}

export const SkillDNA = ({ skills, className, compact = false }: SkillDNAProps) => {
  const chartData = skills.map((s) => ({
    skill: s.skill,
    score: s.score,
    fullMark: 100,
  }))

  if (skills.length === 0) {
    return (
      <GlassPanel className={className} padding="md">
        <Text size="2" color="gray" className="text-center">
          Complete tasks to build your skill profile
        </Text>
      </GlassPanel>
    )
  }

  return (
    <GlassPanel className={className}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Heading size={compact ? '3' : '4'} className="text-white">
            Skill DNA
          </Heading>
          <Badge variant="soft" color="cyan" size="1">
            {skills.length} skills
          </Badge>
        </div>

        <div className={cn('w-full', compact ? 'h-48' : 'h-64')}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData} cx="50%" cy="50%" outerRadius="70%">
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis
                dataKey="skill"
                tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }}
              />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#6366f1"
                fill="#6366f1"
                fillOpacity={0.35}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {!compact && (
          <div className="flex flex-col gap-3">
            {skills.map((skill) => (
              <div key={skill.id} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <Text size="2" className="text-white/80">
                    {skill.skill}
                  </Text>
                  <Text size="1" color="gray">
                    {Math.round(skill.score)} · {skill.completed_tasks_count} tasks
                  </Text>
                </div>
                <Progress value={skill.score} max={100} size="1" color="orange" />
              </div>
            ))}
          </div>
        )}
      </div>
    </GlassPanel>
  )
}
