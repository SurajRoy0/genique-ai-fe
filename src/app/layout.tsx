import type { Metadata } from "next";
import "./globals.css";
import LayoutWrapper from "@/components/common/LayoutWrapper";
import { ThemeProvider } from "next-themes";
import { Quicksand } from "next/font/google";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Genique AI",
  description: "Generated your own Image with Genique AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${quicksand.className} antialiased bg-black`}>
      <ThemeProvider attribute="class" defaultTheme="" enableSystem>
        <LayoutWrapper>{children}</LayoutWrapper>
        </ThemeProvider>   
      </body>
    </html>
  );
}
