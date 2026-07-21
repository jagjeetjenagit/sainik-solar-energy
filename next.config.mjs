/**
 * BASE_PATH is set by the GitHub Pages workflow (e.g. "/sainik-solar-energy")
 * because project pages are served from a sub-path. Leave it unset for local
 * dev, Vercel, or a custom domain (sainiksolarenergy.in).
 * @type {import('next').NextConfig}
 */
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    loader: "custom",
    loaderFile: "./image-loader.js",
  },
};

export default nextConfig;
