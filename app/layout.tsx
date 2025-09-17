import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container mx-auto px-6 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

export const metadata = {
  title: "United BTPO",
  description: "Building strong athletes, strong minds, and strong teams",
  icons: {
    icon: "/favicon.ico",                  // default favicon
    shortcut: "/favicon-32x32.png",       // smaller shortcut icon
    apple: "/apple-touch-icon.png",       // iOS icon
  },
};
