import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  ...(process.env.NODE_ENV === "development" && {
    async redirects() {
      return [{ source: "/", destination: "/en", permanent: false }];
    },
  }),
};
export default config;
