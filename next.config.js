/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  reactStrictMode: true,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

module.exports = nextConfig;
