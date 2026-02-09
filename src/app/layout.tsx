import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paweł Sikora — Senior iOS Developer",
  description:
    "Seasoned iOS Developer with nearly 15 years of experience delivering robust mobile applications across media, healthcare, and technology sectors.",
  openGraph: {
    title: "Paweł Sikora — Senior iOS Developer",
    description:
      "Seasoned iOS Developer with nearly 15 years of experience delivering robust mobile applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
