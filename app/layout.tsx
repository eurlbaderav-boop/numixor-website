import type { Metadata } from "next";
import { InitialLoader } from "@/components/initial-loader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Numixor | Digital Products, B2B Apps & Visual Content",
  description:
    "Numixor builds digital products, B2B applications and premium visual content for companies that want to modernize their communication and operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <InitialLoader />
        {children}
      </body>
    </html>
  );
}
