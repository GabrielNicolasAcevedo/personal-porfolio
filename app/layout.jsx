import { Sometype_Mono } from "next/font/google";
import "./globals.css";
import MainNav from "@/components/MainNav.jsx";
import PageTransition from "@/components/PageTransition.jsx";
import RectangleTransition from "@/components/RectangleTransition.jsx";
import Gradient from "@/components/Gradient.jsx";
import Header from "@/components/Header.jsx";
import { LanguageProvider } from "@/components/language/LanguageProvider";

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
        <LanguageProvider>

          <Gradient />
          <RectangleTransition />

          <PageTransition>
            <div className="flex h-dvh w-full min-h-0">
              {/* Main Nav */}
              <div className="hidden xl:flex w-[285px] h-full bg-secondary shrink-0">
                <MainNav />
              </div>

              <div className="flex flex-col flex-1 min-w-0 min-h-0 w-full max-w-[1130px] px-[15px] mx-auto">
                <Header />
                <main className="flex-1 min-h-0 min-w-0 flex flex-col">
                  {children}
                </main>
              </div>
            </div>
          </PageTransition>
        </LanguageProvider>
      </body>
    </html>
  );
}
