import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "United BTPO",
  description: "Building strong athletes, strong minds, and strong teams.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="bg-blue-700 text-white p-4">
          <nav className="flex gap-6">
            <Link href="/">Home</Link>
            <Link href="/schedule">Schedule</Link>
            <Link href="/events">Events</Link>
            <Link href="/directory">Directory</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-gray-800 text-white text-center py-4">
          © {new Date().getFullYear()} United BTPO
        </footer>
      </body>
    </html>
  );
}
