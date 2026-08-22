import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LowFrame News",
  description: "Official announcements and updates from the entire LowFrame network.",
  openGraph: { title: "LowFrame News", description: "Updates from the entire LowFrame network.", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "LowFrame News", description: "Updates from the entire LowFrame network.", images: ["/og.png"] },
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
