/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    const pageRoutes = [
      '/about',
      '/team',
      '/contact',
      '/gallery',
      '/facilities',
      '/facilities/diagnostics',
      '/facilities/pathology-histopathology',
      '/facilities/radiology',
      '/facilities/telemedicine',
      '/facilities/cssd',
      '/facilities/ambulance-services',
      '/facilities/biomedical-department',
      '/facilities/pharmacy',
      '/facilities/cafeteria',
      '/facilities/library-teaching-rooms',
      '/units',
      '/units/emergency-service',
      '/units/diagnostic-pathology-lab',
      '/units/physiotherapy-department',
      '/units/pharmacy-24x7',
      '/units/surgery-department',
      '/units/medicine-department',
    ];

    return {
      beforeFiles: pageRoutes.map((source) => ({
        source,
        destination: '/',
      })),
    };
  },
};

export default nextConfig;