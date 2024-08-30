// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import '@fortawesome/fontawesome-free/css/all.css';
// import "./globals.scss";
// import Footer from "@/components/Footer";
// import Navbar from "@/components/navbar/Navbar";

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "AIF Horizon",
//   description: " ",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <head>
     
//       </head>
//       <body className={inter.className}>
//        <Navbar/>
//         {children}
//       <Footer/>
//         </body>
//     </html>
//   );
// }




import type { Metadata } from "next";
import { Inter } from "next/font/google";
import '@fortawesome/fontawesome-free/css/all.css';
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.scss";
import Footer from "@/components/Footer";
import Navbar from "@/components/navbar/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AIF Horizon",
  description: "", // Set to an empty string if no description is needed
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head></head>
      <body className={`${inter.className} grid_background`}>
       
        <ThemeProvider
        
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>

      </body>
    </html>
  );
}
