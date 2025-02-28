// module.exports = {
//     images: {
//       domains: ['networkpcb.com'], // Add the domain here
//     },
//   };


// module.exports = {
//   async rewrites() {
//     return [
//       {
//         source: '/api/rfq/public',  // Path in your frontend
//         destination: 'https://server.networkpcb.com/rfq/public',  // External API URL
//       },
//     ];
//   },
//   images: {
//     domains: ['networkpcb.com'],  // Allow images from networkpcb.com domain
//   },
// };






module.exports = {
  async rewrites() {
    return [
      {
        source: "/api/rfq/public", // Path in your frontend
        destination: "https://server.networkpcb.com/rfq/public", // External API URL
      },
    ]
  },
  images: {
    domains: ["networkpcb.com"], // Allow images from networkpcb.com domain
  },
  typescript: {
    // ⚠️ Warning: This will suppress all TypeScript errors during build
    ignoreBuildErrors: true,
  },
}

