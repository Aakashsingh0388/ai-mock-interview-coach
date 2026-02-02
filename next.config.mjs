/** @type {import('next').NextConfig} */
const nextConfig = {
  // Development indicators ko completely band kar do (bottom-left ya right mein "N" / Vercel icon jo dev mode mein dikhta hai)
  devIndicators: false,   // ← Yeh add kar, sabse common "N" watermark (dev mode) ko hata dega

  // Production mein headers se Vercel branding remove (X-Powered-By header)
  poweredByHeader: false,

  // Images optimization off rakha hai (jo tune rakha tha), theek hai agar custom image handling hai
  images: {
    unoptimized: true,
  },

  // Optional: TypeScript strictness off (agar build errors ignore karna hai)
  typescript: {
    ignoreBuildErrors: true,
  },

  // Optional: Agar React strict mode off karna chahe (kabhi-kabhi warnings ke liye)
  // reactStrictMode: false,

  // Agar static export kar raha hai (output: 'export'), to yeh add kar sakta hai
  // output: 'export',
}

export default nextConfig