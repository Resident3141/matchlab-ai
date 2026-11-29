import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MATCHLAB AI",
  description: "Futbol analiz ve olasılık platformu",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
