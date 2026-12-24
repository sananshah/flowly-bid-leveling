/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes plain HTML/CSS/JS to /out. No server needed on Vercel.
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
};

export default nextConfig;
