/** @type {import('next').NextConfig} */
const nextConfig = {
  // Izinkan akses dev server lewat IP lokal (LAN / perangkat lain)
  // agar HMR dan seluruh asset dev termuat normal.
  allowedDevOrigins: [
    '192.168.0.105',
    '192.168.*.*',
    '127.0.0.1',
  ],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;

