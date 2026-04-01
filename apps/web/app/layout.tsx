import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Clawd — Deploy Your AI Agent in 90 Seconds",
  description:
    "Clawd is the easiest way to deploy your own AI agent, live in Telegram, in under 90 seconds. No code, no devops.",
  openGraph: {
    title: "Clawd — Deploy Your AI Agent in 90 Seconds",
    description: "Your own AI agent, live in Telegram. No code required.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-[#0a0a0a] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
