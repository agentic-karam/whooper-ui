import { AccessibilityShell } from "@/components/a11y";
import { AudienceTabs } from "@/components/landing/audience-tabs";
import { CategoryMarquee } from "@/components/landing/category-marquee";
import { Faq } from "@/components/landing/faq";
import { FeatureBento } from "@/components/landing/feature-bento";
import { FinalCta } from "@/components/landing/final-cta";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingNav } from "@/components/landing/landing-nav";

export const LandingPage = () => (
  <div className="landing-root relative min-h-screen overflow-x-clip bg-[#07070a] text-white">
    <div aria-hidden className="landing-noise pointer-events-none fixed inset-0 z-[1]" />
    <LandingNav />
    <main id="main-content" tabIndex={-1} className="relative outline-none">
      <Hero />
      <CategoryMarquee />
      <HowItWorks />
      <FeatureBento />
      <AudienceTabs />
      <Faq />
      <FinalCta />
    </main>
    <LandingFooter />
    <AccessibilityShell showFloatingTrigger />
  </div>
);
