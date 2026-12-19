const basePath = '/Homepage'

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // static site for GitHub Pages
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath + '/',
  env: { NEXT_PUBLIC_BASE_PATH: basePath }, // plain <img> tags are not auto-prefixed
}

module.exports = nextConfig
