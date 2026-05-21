import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Iron Range Amateur Radio Club | N8LVQ",
  description:
    "ARRL-affiliated amateur radio club serving Iron County and the western Upper Peninsula from Caspian, Michigan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
