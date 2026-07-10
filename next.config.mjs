/** @type {import('next').NextConfig} */
const nextConfig = {
  // Locally generated art lives in /public/images; skip the optimizer so the
  // dev server (no sharp) serves them directly.
  images: { unoptimized: true },
};

export default nextConfig;
