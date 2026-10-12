import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // cubing uses workers and WebAssembly; leave its module loading to Node.js.
  serverExternalPackages: ['cubing'],
};

export default nextConfig;
