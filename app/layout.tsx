import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AX Platform",
  description: "B2B AX Platform Demo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
