/** @type {import('next').NextConfig} */

// howto: https://ducanh-next-pwa.vercel.app/docs/next-pwa/getting-started#step-2-add-a-manifestjson-file
const withPWA = require("@ducanh2912/next-pwa").default({
    dest: "public",
    register: true,
});

const nextConfig = {
    output: 'standalone',
    // if NEXT_PUBLIC_API_URL is not set, use default value 'http://localhost:8080'
    env: {
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080',
    }
}

module.exports = withPWA(nextConfig);
