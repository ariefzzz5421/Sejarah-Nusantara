import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import Header from "@/components/Header";
import { chapters } from "@/data/nusantara";
export const metadata = {
  title:
    "Nusantara Chronicle — Atlas & Arsip Interaktif Sejarah Kepulauan Nusantara",
  description:
    "Peta interaktif dan arsip sejarah tujuh wilayah Nusantara, dari seni cadas hingga penyerahan kedaulatan 1949.",
  icons: { apple: "/apple-icon.svg" },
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
        {children}
        <footer className="wrap flex flex-wrap justify-between gap-3">
          <strong>Nusantara Chronicle</strong>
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
