const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  output: "export",
  basePath: isProd ? "/amirul-portfolio" : "",
  images: { unoptimized: true },
};

export default nextConfig;
