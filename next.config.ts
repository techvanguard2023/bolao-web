import type { NextConfig } from "next";

// Gravada no código a cada publicação. Fica em process.env porque o build lê este arquivo em
// mais de um processo, e todos precisam da mesma versão.
process.env.VERSAO_DO_APP ??= process.env.VERCEL_GIT_COMMIT_SHA || Date.now().toString();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: { VERSAO_DO_APP: process.env.VERSAO_DO_APP },
};

export default nextConfig;
