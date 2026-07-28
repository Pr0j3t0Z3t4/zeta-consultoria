import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/zeta-consultoria",
  assetPrefix: "/zeta-consultoria/",
  outputFileTracingRoot: process.cwd(),
  eslint: {
    // O repositório pai possui uma configuração ESLint voltada à API.
    // A checagem de tipos deste site continua sendo executada no build.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
