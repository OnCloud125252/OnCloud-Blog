import {
  PHASE_DEVELOPMENT_SERVER,
  PHASE_PRODUCTION_BUILD,
} from "next/constants.js";

// Turbopack ignores webpack plugins, so Velite starts here instead. `next dev`
// loads this file in a child process whose argv has no "dev", so the phase,
// not argv, tells the dev server from the build. The env flag keeps Velite to
// one run when Next.js loads the config more than once in a process.
/** @type {(phase: string) => Promise<import('next').NextConfig>} */
export default async function config(phase) {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  if (
    (isDev || phase === PHASE_PRODUCTION_BUILD) &&
    !process.env.VELITE_STARTED
  ) {
    process.env.VELITE_STARTED = "1";
    const { build } = await import("velite");
    await build({ watch: isDev, clean: !isDev });
  }
  return {};
}
