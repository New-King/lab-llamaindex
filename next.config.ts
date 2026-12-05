import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/llamaindex",
  trailingSlash: true,
};

export default nextConfig;
