
// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import { auth } from "@/lib/auth/utils/auth";

// import { SessionProvider } from "next-auth/react"
// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "Network PCB ",
//   description: " powered by Goalsr",
// };

// export default async function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   const session = await auth()
//   return (
//     <html lang="en">
//       <body className={inter.className}>

//         <SessionProvider session={session}>
        
//             <main>{children}</main>
  
//         </SessionProvider>
//       </body>
//     </html>
//   );
// }











// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import { SessionProvider } from "next-auth/react";

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "Network PCB",
//   description: "powered by Goalsr",
//   icons: {
//     icon: "/favicon.ico", 
//   },
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <head>
//   <link rel="icon" href="/favicon.png"  type="image/png" />
//   <link rel="icon" href="/favicon.ico"  type="image/ico" />
// </head>

//       <body className={inter.className}>
//         <SessionProvider>{children}</SessionProvider>
//       </body>
//     </html>
//   );
// }












// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import { SessionProvider } from "next-auth/react";
// // import ChatWrapper from "@/components/chat/ChatWrapper"; // ✅ Import here

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "Network PCB",
//   description: "powered by Goalsr",
//   icons: {
//     icon: "/favicon.ico",
//   },
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <head>
//         <link rel="icon" href="/favicon.png" type="image/png" />
//         <link rel="icon" href="/favicon.ico" type="image/ico" />
//       </head>

//       <body className={inter.className}>
//         <SessionProvider>
//           {/* <ChatWrapper> */}
//             {children}
//           {/* </ChatWrapper> */}
//         </SessionProvider>
//       </body>
//     </html>
//   );
// }











import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "next-auth/react";
import Script from "next/script"; // ✅ Import Script for GA
import Analytics from "@/components/analytics";
// import ChatWrapper from "@/components/chat/ChatWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Network PCB",
  description: "powered by Goalsr",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="icon" href="/favicon.ico" type="image/ico" />

        {/* ✅ Google Analytics Scripts */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=G-88ZM5FZ9QM`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-88ZM5FZ9QM');
            `,
          }}
        />
      </head>

      <body className={inter.className}>
        <SessionProvider>
          {/* <ChatWrapper> */}
            {children}
          {/* </ChatWrapper> */}
        </SessionProvider>

        {/* ✅ Tracks route changes */}
        <Analytics />
      </body>
    </html>
  );
}
