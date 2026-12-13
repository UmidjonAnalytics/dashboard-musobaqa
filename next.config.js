/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // The 2nd competition used to live at /arxiv. Links already shared keep
  // working.
  async redirects() {
    return [
      { source: "/arxiv", destination: "/ona-bola", permanent: false },
      // The first version of the dataset; the link now gives the current one.
      { source: "/chess-dataset.zip", destination: "/chess-2026.zip", permanent: false },
    ];
  },
};

module.exports = nextConfig;
