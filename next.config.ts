import { existsSync, readFileSync } from "fs";
import { resolve } from "path";
import type { NextConfig } from "next";

/** Load NEXT_PUBLIC_* vars from .env.client for local dev (Vercel injects these in production). */
const loadClientEnv = () => {
  const clientEnvPath = resolve(process.cwd(), ".env.client");
  if (!existsSync(clientEnvPath)) return;

  for (const line of readFileSync(clientEnvPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separator = trimmed.indexOf("=");
    if (separator === -1) continue;

    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim();

    if (key.startsWith("NEXT_PUBLIC_") && !process.env[key]) {
      process.env[key] = value;
    }
  }
};

loadClientEnv();

const nextConfig: NextConfig = {
  transpilePackages: ["frosted-ui", "@privy-io/react-auth"],
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;
