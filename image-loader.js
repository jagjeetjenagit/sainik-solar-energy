/**
 * Static-export image loader: no optimization server exists, so serve the
 * file as-is — but prepend basePath, which next/image skips for custom
 * loaders (needed on GitHub Pages sub-path deploys).
 */
export default function imageLoader({ src }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return src.startsWith("/") ? `${basePath}${src}` : src;
}
