import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  output: 'standalone',
  async redirects() {
    return [
      {
        source: '/resume-pdf',
        destination: 'https://docs.google.com/document/d/1CIdDvJyXiGVTuwIJ2IKfnolg-8gdcqv58ylVohkB8sU/export?format=pdf',
        permanent: false, 
      },
      {
        source: '/resume-view',
        destination: 'https://docs.google.com/document/d/1CIdDvJyXiGVTuwIJ2IKfnolg-8gdcqv58ylVohkB8sU/preview',
        permanent: false,
      },
    ]
  },
};

export default nextConfig;

