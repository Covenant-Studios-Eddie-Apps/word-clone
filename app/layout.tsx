import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Word Clone",
  description: "A Wordle clone by Covenant Studios. Guess the 5-letter word in 6 tries.",
  openGraph: {
    title: "Word Clone",
    description: "A Wordle clone by Covenant Studios. Guess the 5-letter word in 6 tries.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={geist.className}>{children}</body>
    </html>
  );
}
