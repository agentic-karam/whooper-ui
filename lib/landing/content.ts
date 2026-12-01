import {
  BadgeCheck,
  Banknote,
  Bot,
  Briefcase,
  Clock,
  Coins,
  FileCheck2,
  Fingerprint,
  Gauge,
  Layers,
  Lock,
  Rocket,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#audiences", label: "For teams & talent" },
  { href: "#faq", label: "FAQ" },
] as const;

export const HERO_STATS = [
  { value: 12481, prefix: "", suffix: "", label: "Tasks completed" },
  { value: 2.4, prefix: "$", suffix: "M", decimals: 1, label: "Settled in USDC" },
  { value: 98.4, prefix: "", suffix: "", decimals: 1, label: "Avg. AI review score" },
  { value: 30, prefix: "<", suffix: "s", label: "Median review time" },
] as const;

export type LifecycleStage = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  { id: "post", label: "Posted", icon: Sparkles },
  { id: "fund", label: "Funded", icon: Lock },
  { id: "claim", label: "Claimed", icon: Fingerprint },
  { id: "submit", label: "Submitted", icon: FileCheck2 },
  { id: "review", label: "AI reviewed", icon: Bot },
  { id: "paid", label: "Paid", icon: Banknote },
];

export const DEMO_TASK = {
  id: "TF-2847",
  title: "Landing page redesign in Figma",
  category: "Design",
  budget: 450,
  worker: "maya.eth",
  workerTrust: 92,
  txHash: "0x8f3a…c21d",
  payoutTx: "0x41be…9a07",
  score: 94,
  criteria: [
    { label: "Requirements met", value: 96 },
    { label: "Quality", value: 93 },
    { label: "Completeness", value: 92 },
  ],
};

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Describe & fund",
    description:
      "Tell the AI task builder what you need. It drafts scope, criteria, and budget - you fund it into USDC escrow on Base.",
    icon: Sparkles,
    accent: "ember",
  },
  {
    step: "02",
    title: "Talent claims it",
    description:
      "Vetted workers matched by Skill DNA claim the task. Funds are locked, so everyone knows the money is real.",
    icon: Fingerprint,
    accent: "gold",
  },
  {
    step: "03",
    title: "AI reviews the work",
    description:
      "Every submission is scored against your acceptance criteria in seconds - with a clear breakdown, not a black box.",
    icon: Bot,
    accent: "violet",
  },
  {
    step: "04",
    title: "Crypto settles it",
    description:
      "Approve and the payout lands in the worker's wallet on-chain. No invoices, no net-30, no chasing payments.",
    icon: Banknote,
    accent: "emerald",
  },
] as const;

export const BUILDER_PROMPT =
  "Need a 3-page landing site redesign with a dark theme, delivered in Figma by Friday.";

export const BUILDER_FIELDS = [
  { label: "Category", value: "Design" },
  { label: "Budget", value: "450 USDC" },
  { label: "Deadline", value: "3 days" },
  { label: "Criteria", value: "4 checks" },
];

export const SKILL_DNA = [
  { label: "UI design", value: 94 },
  { label: "Frontend", value: 88 },
  { label: "Copywriting", value: 72 },
  { label: "Research", value: 65 },
];

export const MARKET_TASKS = [
  { title: "Build a Next.js pricing page", category: "Development", budget: 600, status: "Funded" },
  { title: "Write 5 SEO blog posts on DeFi", category: "Content Writing", budget: 320, status: "Open" },
  { title: "Edit a 60s product launch video", category: "Video & Audio", budget: 280, status: "Funded" },
  { title: "Competitor analysis for a wallet app", category: "Research", budget: 400, status: "In review" },
  { title: "Design a token dashboard in Figma", category: "Design", budget: 750, status: "Funded" },
  { title: "Clean & chart 10k rows of sales data", category: "Data Analysis", budget: 220, status: "Open" },
  { title: "Moderate a Discord launch week", category: "Community", budget: 180, status: "Funded" },
] as const;

export const AUDIENCES = {
  business: {
    tab: "For businesses",
    title: "Ship more work without growing headcount.",
    description:
      "Post a task in plain English, fund it once, and only pay for work that passes review. Your budget sits in escrow until you're happy.",
    cta: { href: "/tasks/new", label: "Post your first task" },
    points: [
      { icon: Sparkles, title: "AI task builder", text: "Turn a one-line brief into scoped requirements and criteria." },
      { icon: ShieldCheck, title: "Escrow-protected budget", text: "USDC stays locked until the work is approved." },
      { icon: Gauge, title: "Reviews in seconds", text: "AI checks every submission against your criteria." },
      { icon: Scale, title: "Fair disputes", text: "Disagree with a result? Open a dispute with full context." },
    ],
    metrics: [
      { value: "3x", label: "faster turnaround" },
      { value: "0", label: "invoices to chase" },
    ],
  },
  worker: {
    tab: "For workers",
    title: "Get paid the moment your work is approved.",
    description:
      "Browse funded tasks that match your skills, deliver great work, and watch USDC hit your wallet - no waiting on payment terms.",
    cta: { href: "/marketplace", label: "Browse funded tasks" },
    points: [
      { icon: Coins, title: "Every task is pre-funded", text: "The money is in escrow before you start." },
      { icon: Zap, title: "Instant on-chain payouts", text: "Approved work settles straight to your wallet on Base." },
      { icon: TrendingUp, title: "Reputation that compounds", text: "Skill DNA and trust score grow with every delivery." },
      { icon: Target, title: "Clear acceptance criteria", text: "Know exactly what \"done\" means before you claim." },
    ],
    metrics: [
      { value: "2.1s", label: "avg. settlement" },
      { value: "100%", label: "pre-funded tasks" },
    ],
  },
} as const;

export type AudienceKey = keyof typeof AUDIENCES;

export const TRUST_POINTS = [
  { icon: Lock, label: "USDC escrow" },
  { icon: Layers, label: "Built on Base" },
  { icon: BadgeCheck, label: "AI-verified work" },
  { icon: Wallet, label: "Email or wallet sign-in" },
];

export const FAQS = [
  {
    q: "How does escrow work?",
    a: "When a business funds a task, the USDC budget is sent to escrow on Base before any work starts. It's only released to the worker once the submission is approved - so businesses never pay for unfinished work and workers never work for free.",
  },
  {
    q: "What does the AI review actually check?",
    a: "Each task has acceptance criteria defined up front. The AI scores the submission against every criterion and returns a breakdown - requirements met, quality, and completeness - so both sides can see why a score was given.",
  },
  {
    q: "What if I disagree with the AI's review?",
    a: "The AI speeds up reviews, but it isn't the final word. Businesses approve and release payment, and either side can open a dispute with the full submission thread attached.",
  },
  {
    q: "Do I need a crypto wallet to get started?",
    a: "No. You can sign in with email and a wallet is created for you automatically. If you already have one, connect it and you're ready to go.",
  },
  {
    q: "Which chain and currency do you use?",
    a: "Payments settle in USDC on Base - fast, low-fee, and stable, so a 450 USDC task pays out as 450 USDC.",
  },
  {
    q: "What kind of work can I post?",
    a: "Anything with a clear deliverable: development, design, marketing, writing, research, data analysis, video and audio, community work, and more.",
  },
];

export const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { href: "/marketplace", label: "Marketplace" },
      { href: "/tasks/new", label: "Post a task" },
      { href: "/dashboard", label: "Dashboard" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "#how-it-works", label: "How it works" },
      { href: "#features", label: "Features" },
      { href: "#faq", label: "FAQ" },
    ],
  },
] as const;

export const FINAL_CTA_POINTS = [
  { icon: Clock, label: "Post in under 2 minutes" },
  { icon: Briefcase, label: "Pay only for approved work" },
  { icon: Rocket, label: "Payouts in seconds" },
];
