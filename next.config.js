// module.exports = {
//     images: {
//       domains: ['networkpcb.com'], // Add the domain here
//     },
//   };


module.exports = {
  async rewrites() {
    return [
      {
        source: '/api/rfq/public',  // Path in your frontend
        destination: 'http://35.166.254.199:3000/rfq/public',  // External API URL
      },
    ];
  },
  images: {
    domains: ['networkpcb.com'],
  },
};
