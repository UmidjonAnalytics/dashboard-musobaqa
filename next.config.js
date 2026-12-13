/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // The 2nd competition used to live at /arxiv. Links already shared keep
  // working.
  async redirects() {
    return [
      { source: "/arxiv", destination: "/ona-bola", permanent: false },
      // Earlier versions of the dataset; the links now give the current one.
      { source: "/chess-dataset.zip", destination: "/shaxmat-2026.zip", permanent: false },
      { source: "/chess-2026.zip", destination: "/shaxmat-2026.zip", permanent: false },
    ];
  },
};

module.exports = nextConfig;
