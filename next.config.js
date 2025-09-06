module.exports = {
  async rewrites() {
    return [
      {
        source: "/api/rfq/public",
        destination: "https://networkpcb.com/rfq/public",
      },
    ];
  },
  experimental: {
    allowedDevOrigins: [
      "http://localhost:3000",
      "https://networkpcb.com",
    ],
  },
  images: {
    domains: ["networkpcb.com"],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};
