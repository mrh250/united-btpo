import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-primary text-secondary px-6 py-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo + Site Title */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/united-logo.png"   // make sure the file is in /public
            alt="United Logo"
            width={60}
            height={60}
            priority
          />
          <span className="text-2xl font-bold">United BTPO</span>
        </Link>

        {/* Navigation */}
        <nav className="space-x-4">
          <Link href="/schedule">Schedule</Link>
          <Link href="/events">Events</Link>
          <Link href="/directory">Directory</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
