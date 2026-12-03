
import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScrolling";

export const metadata: Metadata = {
  title: "Maverick EV",
  description:
    "End-to-end EV infrastructure and technology solutions built for businesses, fleets and organisations ready to move forward.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body><SmoothScroll>{children}</SmoothScroll></body>
    </html>
  );
}
