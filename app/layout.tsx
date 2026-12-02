
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chiramukathu Opticals | See Better. Live Better.",
  description:
    "Discover quality eyewear at affordable prices from Chiramukathu Opticals, Pathanamthitta, trusted since 1991.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
