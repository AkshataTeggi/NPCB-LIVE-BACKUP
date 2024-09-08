import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LayoutFooter } from "@/components/layout/footer";
import { LayoutHeader } from "@/components/layout/header";
import { ContactBlock } from "@/components/layout/contact-block";
import FloatingButtons from "@/components/shared/FloatingButton";
import Chatbot from "@/components/chat/Chatbot";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Network PCB ",
  description: " powered by Goalsr",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LayoutHeader />
        <main>{children}</main>
        <ContactBlock />
        
        <LayoutFooter />
        <FloatingButtons />
        <Chatbot />
      </body>
    </html>
  );
}
