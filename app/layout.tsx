import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rewire Your Mind - Recovery App",
  description: "Track your recovery journey and rewire your mind for success",
  manifest: "/manifest.json",
  themeColor: "#2D1B69",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Rewire Your Mind",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/icon-192.png" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
