import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Episode Poll App - Supabase Edition",
  description: "Create episodes and polls, vote on your favorites - powered by Supabase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
