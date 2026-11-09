
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navigationLinks = [
    { name: "Home", href: "/" },
    { name: "Exercises", href: "/exercises" },
    { name: "Workout Guide", href: "/workoutguide" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="relative text-background p-4 flex justify-between items-center">

      {/* Desktop Navigation */}
      <div className="hidden md:flex justify-center space-x-8 w-full">
        {navigationLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={`p-2 hover:bg-gray-200 hover:rounded-md transition-all duration-300 ${
              pathname === link.href
                ? "bg-gray-200 rounded-md"
                : ""
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <button
  onClick={() => setIsOpen(!isOpen)}
  className="md:hidden ml-auto w-10 h-10 flex flex-col items-center justify-center gap-[6px]
  active:scale-75 
  transition-transform duration-200 ease-out"
  aria-label="Toggle navigation"
  aria-expanded={isOpen}
>
  <span
    className={`w-6 h-[2px] bg-current rounded-full transition-all duration-300 ${
      isOpen ? "rotate-45 translate-y-[4px]" : ""
    }`}
  />

  <span
    className={`w-5 h-[2px] bg-current rounded-full transition-all duration-300 ${
      isOpen ? "-rotate-45 -translate-y-[4px] w-6" : ""
    }`}
  />
</button>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white text-gray-800 shadow-md p-4 flex flex-col gap-2 z-50 md:hidden">
          {navigationLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`p-3 rounded-md transition-colors duration-300 ${
                pathname === link.href
                  ? "bg-gray-200"
                  : "hover:bg-gray-100"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}

    </nav>
  );
}
