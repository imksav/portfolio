import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Keshav Bhandari | Data Analyst",
  description: "Data Analyst & Full-Stack Developer based in the United Kingdom",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        {children}
      </body>
    </html>
  );
}
