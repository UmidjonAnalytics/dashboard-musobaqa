/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // The 2nd competition used to live at /arxiv. Links already shared keep
  // working.
  async redirects() {
    return [{ source: "/arxiv", destination: "/ona-bola", permanent: false }];
  },
};

module.exports = nextConfig;
