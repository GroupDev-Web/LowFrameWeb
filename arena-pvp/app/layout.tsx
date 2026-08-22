import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LowFrame Arena PvP",
  description: "The official LowFrame Arena PvP combat server.",
  openGraph: { title: "LowFrame Arena PvP", description: "Fight on the LowFrame network.", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "LowFrame Arena PvP", description: "Fight on the LowFrame network.", images: ["/og.png"] },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
