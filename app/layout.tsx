
import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "./cart-provider";

export const metadata: Metadata = {
  title: "Chiramukathu Opticals | See Better. Live Better.",
  description:
    "Discover quality eyewear at affordable prices from Chiramukathu Opticals, Pathanamthitta, trusted since 1991.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
