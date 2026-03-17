/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  /**
   * For GitHub Pages, set:
   *   NEXT_BASE_PATH=/your-repo-name
   *   NEXT_ASSET_PREFIX=/your-repo-name/
   * in the build environment.
   */
  basePath: process.env.NEXT_BASE_PATH || '',
  assetPrefix: process.env.NEXT_ASSET_PREFIX || undefined,
  images: {
    // Static export + GitHub Pages: no on-the-fly optimization
    unoptimized: true,
  },
  eslint: {
    dirs: ['src'],
  },
};

export default nextConfig;

