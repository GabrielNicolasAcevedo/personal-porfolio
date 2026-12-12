import { Sometype_Mono } from "next/font/google";
import "./globals.css";
import MainNav from "@/components/MainNav.jsx";
import PageTransition from "@/components/PageTransition.jsx";
import RectangleTransition from "@/components/RectangleTransition.jsx";
import Gradient from "@/components/Gradient.jsx";
import Header from "@/components/Header.jsx";

const sometypeMono = Sometype_Mono({
  variable: "--font-sometypeMono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Gabriel Acevedo | Developer Portfolio",
  description: "Portfolio showcasing my projects and skills as a developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en"
    >
      <body className={`${sometypeMono.variable} antialiased overflow-x-hidden xl:overflow-hidden relative`}>
        <Gradient />
        <RectangleTransition />
        <PageTransition>
          <div className="flex">
            {/* Main Nav */}
            <div className="hidden xl:flex w-[285px] h-screen bg-secondary shrink-0">
              <MainNav />
            </div>

            <div className="w-full max-w-[1130px] px-[15px] mx-auto">
              <Header/>
              <main className="pt-20 xl:pt-0">
                {children}
                </main>
            </div>
          </div>
        </PageTransition>
      </body>
    </html>
  );
}
