import type { Metadata } from "next";
import { Inter as FontSans } from "next/font/google";
import localFont from "next/font/local";

import "./globals.css";
import { Pattern } from "./_components/pattern";
import { SiteFooter } from "./_components/footer";
import { SiteHeader } from "./_components/header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { SiteSidebar } from "./_components/sidebar";
import { ThemeProvider } from "@/components/theme-provider";
import { siteConfig } from "@/config/site";

const calSans = localFont({
  src: "./fonts/CalSans-SemiBold.woff2",
  variable: "--font-heading",
});
const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${calSans.variable} ${fontSans.variable} antialiased`}>
        <ThemeProvider>
          <SidebarProvider>
            <Pattern />
            <SiteSidebar />
            <SidebarInset>
              <SiteHeader />
              <div className="flex flex-col py-16 h-full">{children}</div>
              <SiteFooter />
            </SidebarInset>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
