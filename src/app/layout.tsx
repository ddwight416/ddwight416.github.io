import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dont'e Dwight | Software Engineer",
  description: "Portfolio of Dont'e Dwight, computer science student at the University of Georgia.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
