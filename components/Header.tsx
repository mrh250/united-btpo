import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md shadow-md">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo + Site Title */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/united-logo.png"   // make sure the file is in /public
            alt="United Logo"
            width={60}
            height={60}
            priority
          />
          <span className="text-2xl font-bold text-[#ecd100]">United BTPO</span>
        </Link>

        {/* Navigation */}
        <nav className="space-x-6">
          <Link href="/schedule" className="text-white font-medium hover:text-[#ecd100] transition">
            Schedule
          </Link>
          <Link href="/events" className="text-white font-medium hover:text-[#ecd100] transition">
            Events
          </Link>
          <Link href="/directory" className="text-white font-medium hover:text-[#ecd100] transition">
            Directory
          </Link>
          <Link href="/contact" className="text-white font-medium hover:text-[#ecd100] transition">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
