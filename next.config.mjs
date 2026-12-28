import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  agentRules: false, // keep `next dev` from writing AGENTS.md into the project
  experimental: { agentUpgrade: false },
  // this folder is its own project, even though it sits inside a larger repository
  turbopack: { root: dirname(fileURLToPath(import.meta.url)) },
};
