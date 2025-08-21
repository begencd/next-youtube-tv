import { parseUrl } from "@/lib/helper";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const parsedUrl = parseUrl(process.env.NEXT_PUBLIC_API_URL || "");

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: parsedUrl.protocol,
        hostname: parsedUrl.hostname,
        // port: parsedUrl.port,
        pathname: "/media/**",
      } as any,
    ],
  },
};

export default withNextIntl(nextConfig);
