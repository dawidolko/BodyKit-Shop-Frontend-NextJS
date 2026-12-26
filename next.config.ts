/* Next.js settings of the static export.
   basePath: Base path for GitHub Pages. A repository published at https://<user>.github.io/<repo>/ needs a
   basePath. The site runs on a custom domain, so this stays empty unless overridden.
   output: Full static export - no server, runs anywhere including GitHub Pages.
   trailingSlash: GitHub Pages serves directories through their index.html, so trailing slashes are required;
   without them /products would 404 instead of resolving to /products/index.html.
   unoptimized: next/image has no optimizer under output:'export' - images are already pre-processed into
   AVIF/WebP by scripts/optimize-images.mjs.
   typescript: A type error must stop the production build. Linting runs separately (npm run lint) - Next 16
   no longer accepts an `eslint` key in this config. */
import type { NextConfig } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export',

  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,

  trailingSlash: true,

  experimental: { globalNotFound: true },

  images: {
    unoptimized: true,
  },

  typescript: { ignoreBuildErrors: false },

  productionBrowserSourceMaps: false,
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
