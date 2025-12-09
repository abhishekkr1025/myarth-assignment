// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { Sarina } from "next/font/google";



export const metadata: Metadata = {
  title: "Ngo Foundation - Empowering Lives Through Skill Development",
  description:
    "Ngo Foundation bridges potential and opportunity through skill development programs for all ages.",
};



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  );
}
