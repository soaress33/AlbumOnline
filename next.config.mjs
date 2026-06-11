// Configuração do Next.js
 
const nextConfig = {
  images: {
    // Libera o site a mostrar imagens vindas do Vercel Blob.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
    ],
  },
   experimental: {
    serverActions: {
      bodySizeLimit: "4.5mb",
    },
  },
};
 
export default nextConfig;
 