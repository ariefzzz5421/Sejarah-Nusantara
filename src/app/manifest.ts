import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nusantara Chronicle",
    short_name: "Nusantara",
    lang: "id",
    description: "Atlas dan arsip interaktif sejarah kepulauan Nusantara",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F2EC",
    theme_color: "#9A3D22",
    icons: [
      { src: "/icons/kompas-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/kompas-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/kompas-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      { name: "Rak Arsip", url: "/#katalog" },
      { name: "Linimasa Kerajaan", url: "/linimasa" },
    ],
  };
}
