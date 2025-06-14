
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












import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "next-auth/react";
// import ChatWrapper from "@/components/chat/ChatWrapper"; // ✅ Import here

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
      </head>

      <body className={inter.className}>
        <SessionProvider>
          {/* <ChatWrapper> */}
            {children}
          {/* </ChatWrapper> */}
        </SessionProvider>
      </body>
    </html>
  );
}
