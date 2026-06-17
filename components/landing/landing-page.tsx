'use client'

import { Theme } from 'frosted-ui'
import { ScrollHero } from '@/components/landing/ScrollHero'
import { LandingBackground } from '@/components/landing/landing-background'
import { HowItWorksSection } from '@/components/landing/sections/HowItWorksSection'
import { AiReviewSection } from '@/components/landing/sections/AiReviewSection'
import { CryptoPaymentsSection } from '@/components/landing/sections/CryptoPaymentsSection'
import { SkillDnaSection } from '@/components/landing/sections/SkillDnaSection'
import { LiveMarketplaceSection } from '@/components/landing/sections/LiveMarketplaceSection'
import { FinalCtaSection } from '@/components/landing/FinalCtaSection'
import { AccessibilityShell } from '@/components/a11y'
import { useLenis } from '@/hooks/use-lenis'

export const LandingPage = () => {
  useLenis()

  return (
    <Theme appearance="dark" accentColor="orange" grayColor="gray">
      <div className="relative min-h-screen bg-[#06060a] text-[var(--text-primary)]">
        <main id="main-content" tabIndex={-1} className="relative outline-none">
          <ScrollHero />
          <div className="relative">
            <LandingBackground variant="subtle" />
            <HowItWorksSection />
            <AiReviewSection />
            <CryptoPaymentsSection />
            <SkillDnaSection />
            <LiveMarketplaceSection />
            <FinalCtaSection />
          </div>
        </main>
        <AccessibilityShell showFloatingTrigger />
      </div>
    </Theme>
  )
}
