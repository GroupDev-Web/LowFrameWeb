import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LowFrame Anarchy — No Rules. No Resets.",
  description: "LowFrame Anarchy is a permanent Minecraft anarchy world for Java and Bedrock players.",
  other: {
    "codex-preview": "development",
  },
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
