import { Manrope } from "next/font/google";
import "./globals.css";
import "./fix.css";

const manrope = Manrope({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"], variable: "--font" });

export const metadata = {
  title: "Torque 2027 · Conferencia y test ride de motos en Mendoza",
  description: "Dos días de charlas, rutas y test ride con Moto Morbidelli T1002VX, CFMoto 450MT, Honda Africa Twin, Voge 800 Rally y Suzuki V-Strom 1050.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
