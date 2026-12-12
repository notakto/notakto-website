import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	async redirects() {
		return [
			{
				source: "/vsComputer",
				destination: "/vs-computer",
				permanent: true,
			},
			{
				source: "/vsPlayer",
				destination: "/vs-player",
				permanent: true,
			},
			{
				source: "/liveMatch",
				destination: "/live-match",
				permanent: true,
			},
			{
				source: "/bugs",
				destination: "https://github.com/notakto/notakto-website/issues",
				permanent: true,
			},
		];
	},
	output: "standalone",
	images: {
		unoptimized: false,
		minimumCacheTTL: 60,
		remotePatterns: [
			{
				protocol: "https",
				hostname: "lh3.googleusercontent.com",
				pathname: "/**",
			},
			{
				protocol: "https",
				hostname: "ik.imagekit.io",
				pathname: "/notakto/**",
			},
		],
	},
	compiler: {
		removeConsole: process.env.NODE_ENV === "production",
	},
	experimental: {
		optimizePackageImports: ["@mui/material", "@mui/icons-material"],
	},
	compress: true,
	turbopack: {},
};

export default nextConfig;
