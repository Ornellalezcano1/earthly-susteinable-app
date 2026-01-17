import React from "react";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Earthly",
  description: "Explore el mundo de forma responsable",
  // No necesitas definir 'icons' ni 'openGraph images' aquí.
  // Al tener 'icon.png' y 'opengraph-image.png' en src/app/,
  // Next.js inyecta las etiquetas <link> y <meta> automáticamente.
};

/**
 * RootLayout es el componente maestro de la aplicación.
 * Aplica los márgenes de Earthly: 30px (arriba/abajo) y 60px (lados)
 * mediante la clase 'earthly-layout' definida en globals.css.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: "#050609",
          color: "white",
        }}
      >
        {/* El contenedor 'main' con la clase 'earthly-layout' garantiza 
            el encuadre de 1920x1080 con los márgenes solicitados.
        */}
        <main className="earthly-layout">
          {children}
        </main>
      </body>
    </html>
  );
}