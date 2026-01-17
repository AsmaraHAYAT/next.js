import Link from "next/link";
import Image from "next/image";

const Header = () => {
  return (
    <header className="bg-yellow shadow-md">
      <div className="container mx-auto flex items-center justify-between p-4">
        
        {/* Logo + Title */}
        <div className="flex items-center space-x-3">
          <Image src="/logo.png" alt="Logo" width={50} height={50} />
          <span className="text-xl font-bold text-gray-800">My Website</span>
        </div>

        {/* Navbar */}
        <nav className="space-x-6">
          <Link href="/" className="text-purple-700 hover:text-blue-600">Home</Link>
          <Link href="/about" className="text-purple-700 hover:text-blue-600">About</Link>
          <Link href="/contact" className="text-purple-700 hover:text-blue-600">Contact</Link>
        </nav>

      </div>
    </header>
  );
};

export default Header;
