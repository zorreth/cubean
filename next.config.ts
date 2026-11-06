import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

import { version } from './package.json';

const nextConfig: NextConfig = {
  // cubing uses workers and WebAssembly; leave its module loading to Node.js.
  serverExternalPackages: ['cubing'],
  output: 'standalone',
  env: { version },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
