import Link from "next/link";
import { AppLogo } from "@/components/brand/app-logo";
import { APP_NAME } from "@/lib/constants";
import { FOOTER_LINKS } from "@/lib/landing/content";

export const LandingFooter = () => (
  <footer className="border-t border-white/[0.06]">
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
      <div>
        <AppLogo wordmarkClassName="text-[15px] font-semibold text-white" />
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/45">
          The AI-verified task marketplace. Funded in escrow, reviewed by AI, settled in USDC on Base.
        </p>
      </div>
      {FOOTER_LINKS.map((group) => (
        <nav key={group.title} aria-label={group.title}>
          <p className="text-[13px] font-medium text-white/80">{group.title}</p>
          <ul className="mt-4 space-y-2.5">
            {group.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/45 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>
    <div className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-[13px] text-white/35 sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
        </p>
        <p>Built on Base · Settled in USDC</p>
      </div>
    </div>
  </footer>
);
