/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'admin.apoorvaproducts.com',
                port: '',
                pathname: '/uploads/**',
            },
            {
                protocol: 'http',
                hostname: 'admin.apoorvaproducts.com',
                port: '',
                pathname: '/uploads/**',
            },
            {
                protocol: 'https',
                hostname: 'localhost',
                port: '',
                pathname: '/uploads/**',
            }
        ],
        formats: ['image/webp', 'image/avif'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    },
    // Remove standalone output to fix the warning
    // output: 'standalone',
    // Handle build errors gracefully
    onDemandEntries: {
        maxInactiveAge: 25 * 1000,
        pagesBufferLength: 2,
    },
    // Add error handling for static generation
    generateBuildId: async () => {
        return 'build-' + Date.now()
    },
    // Fix workspace root warning
    // outputFileTracingRoot: '/Users/krishanvi/Documents/apoorvajs'
};

export default nextConfig;