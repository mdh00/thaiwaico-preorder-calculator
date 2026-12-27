import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thaiwaico — GMMTV Shop Pre-Order Cost Calculator",
  description: "Estimate your GMMTV Shop pre-order total in Sri Lankan Rupees.",
  icons: {
    icon: "/thaiwaico_logo.png",
    apple: "/thaiwaico_logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
