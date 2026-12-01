import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhoomika Gowda | Classical Dance Artist",
  description:
    "Official portfolio of Bhoomika Gowda, Bharatanatyam and Odissi artist, Doordarshan B-Grade artist and Natya Pushpa Award recipient.",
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