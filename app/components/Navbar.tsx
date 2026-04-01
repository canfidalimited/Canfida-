// components/Navbar.tsx
import React from 'react';
import Link from 'next/link';
import { Globe, Search, ChevronDown } from 'lucide-react'; // Example icons

const Navbar: React.FC = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 text-white bg-black bg-opacity-30">
      {/* Top Bar - Stock Ticker */}
      <div className="bg-black bg-opacity-70 text-xs py-1 px-6 tracking-wider flex items-center">
        <span className="mr-4">PKR 148.99</span>
        {/* The triangle icon is a small detail */}
        <span className="text-red-500 mr-1">&#9650;</span> 
        <span className="text-red-500">-0.0258%</span>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto flex justify-between items-center h-16 px-6">
        {/* Logo/Site Name */}
        <Link href="/" className="text-2xl font-sans font-medium uppercase tracking-widest text-white">
            systems
        </Link>
        
        {/* Menu Items (Right Side) */}
        <div className="hidden lg:flex items-center space-x-8">
          <NavLink href="/services" label="Services" />
          <NavLink href="/industries" label="Industries" />
          <NavLink href="/insights" label="Insights" />
          <NavLink href="/about" label="About" />
          <Link href="/careers" className="hover:text-gray-300 transition duration-150">
            Careers
          </Link>
          <NavLink href="/investors" label="Investors" />
        </div>

        {/* Icons/Utilities (Far Right) */}
        <div className="flex items-center space-x-5">
          <Search className="h-5 w-5 cursor-pointer hover:text-gray-300" />
          <Link href="/global" aria-label="Global Site Selection">
            <Globe className="h-5 w-5 cursor-pointer hover:text-gray-300" />
          </Link>
          {/* Download/Arrow Icon for Language */}
          <ChevronDown className="h-4 w-4 cursor-pointer hover:text-gray-300" /> 
        </div>
      </nav>
    </header>
  );
};

// Helper for Dropdown/Caret Links
const NavLink: React.FC<{ href: string; label: string }> = ({ href, label }) => (
  <Link href={href} className="flex items-center hover:text-gray-300 transition duration-150">
    {label}
    <ChevronDown className="ml-1 h-3 w-3" />
  </Link>
);

export default Navbar;