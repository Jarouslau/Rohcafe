import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-space-grotesk",
  display: "swap"
});

export const metadata: Metadata = {
  title: "ROH | Kaviareň & bar v Bratislave",
  description:
    "ROH je kaviareň a bar na rohu Vajnorskej 10 v Bratislave. Káva cez deň, víno a pivo večer.",
  openGraph: {
    title: "ROH | Kaviareň & bar v Bratislave",
    description: "Kaviareň & bar na rohu Vajnorskej 10. Coffee · wine · beer."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sk" className={spaceGrotesk.variable}>
      <body>{children}</body>
    </html>
  );
}
