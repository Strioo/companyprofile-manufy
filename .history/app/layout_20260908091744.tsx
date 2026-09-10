import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manufy | Manufacturing Built for Tomorrow",
  description:
    "Precision manufacturing, prototyping, fabrication, and assembly for ambitious industrial teams.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
