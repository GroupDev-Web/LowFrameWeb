import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LowFrame SMP",
  description: "The official LowFrame SMP survival server.",
  openGraph: { title: "LowFrame SMP", description: "Survival on the LowFrame network.", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "LowFrame SMP", description: "Survival on the LowFrame network.", images: ["/og.png"] },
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
