import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import "./era.css";
import BookPassage from "@/components/BookPassage";
import "@/components/shelf.css";
import "./binding.css";
import Header from "@/components/Header";
import { chapters } from "@/data/nusantara";
export const metadata = {
  title:
    "Nusantara Chronicle — Atlas & Arsip Interaktif Sejarah Kepulauan Nusantara",
  description:
    "Peta interaktif dan arsip sejarah tujuh wilayah Nusantara, dari seni cadas hingga penyerahan kedaulatan 1949.",
  icons: {
    apple: {
      url: "/icons/apple-touch-icon.png",
      sizes: "180x180",
      type: "image/png",
    },
    icon: [
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Header
          items={chapters.map(({ title, slug, area, period }) => ({
            title,
            slug,
            area,
            period,
          }))}
        />
        <BookPassage>{children}</BookPassage>
        <footer className="wrap flex flex-wrap justify-between gap-3">
          <strong>Nusantara Chronicle</strong>
          <a className="accent font-semibold" href="/koleksi">
            Koleksi faksimile
          </a>
          <span>
            Ilustrasi rekonstruksi artistik · Peta dasar ©{" "}
            <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">
              Mapzen dan kontributor
            </a>{" "}
            · <a href="https://www.naturalearthdata.com/">Natural Earth</a>
          </span>
        </footer>
      </body>
    </html>
  );
}
