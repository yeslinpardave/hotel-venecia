import type { Metadata } from "next";
import { Young_Serif, Albert_Sans } from "next/font/google";
import { ReservaProvider } from "@/components/reserva-context";
import "./globals.css";

const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  subsets: ["latin"],
  weight: "400",
});

const albertSans = Albert_Sans({
  variable: "--font-albert-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hotelvenecia.pe"),
  title: {
    default: "Hotel con cochera en Huánuco | Hotel Venecia",
    template: "%s | Hotel Venecia",
  },
  description:
    "Hotel en Huánuco con cochera interna con portón propio, desayuno incluido y zona tranquila. Habitaciones desde S/ 87 la noche.",
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Hotel Venecia",
    images: ["/fotos/fachada.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // `data-scroll-behavior` le dice a Next que el scroll suave de globals.css es
  // solo para los anclajes: al cambiar de ruta salta al inicio sin animación.
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${youngSerif.variable} ${albertSans.variable}`}
    >
      <body className="antialiased">
        <ReservaProvider>{children}</ReservaProvider>
      </body>
    </html>
  );
}
