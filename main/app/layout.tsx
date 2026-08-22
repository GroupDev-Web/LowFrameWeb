import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LowFrameMC",
  description: "The official LowFrame Minecraft network. Join on Java, Bedrock, console, or Eaglercraft.",
  openGraph: { title: "LowFrameMC", description: "Java, Bedrock, console, and Eaglercraft. One LowFrame network.", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "LowFrameMC", description: "Java, Bedrock, console, and Eaglercraft. One LowFrame network.", images: ["/og.png"] },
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
