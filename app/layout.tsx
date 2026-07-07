import type { Metadata } from "next";
import "./globals.css";
import Cursor from "@/components/Cursor";
import BackgroundFX from "@/components/BackgroundFX";

export const metadata: Metadata = {
  title: "Suganth G | Portfolio",
  description: "Where Biology Meets Innovation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BackgroundFX />
        <Cursor />
        {children}
      </body>
    </html>
  );
}