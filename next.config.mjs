/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'capitalbaths.com' },
      { protocol: 'https', hostname: 'itopsceramics.com' },
      { protocol: 'https', hostname: 'faliving.ae' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'ultrastones.com' },
      { protocol: 'https', hostname: 'encrypted-tbn0.gstatic.com' },
      { protocol: 'https', hostname: 'marble.com' },
      { protocol: 'https', hostname: 'rikett.net' },
      { protocol: 'https', hostname: 'duraamen.ae' },
      { protocol: 'https', hostname: 'www.bobvila.com' },
    ],
  },
};

export default nextConfig;
