
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navigation() {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const navigationLinks = [
    { name: "Home", href: "/" },
    { name: "Exercises", href: "/exercises" },
    { name: "Workout Guide", href: "/workoutguide" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    const dark =
      savedTheme === "dark" ||
      (!savedTheme &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  // Toggle dark and light mode
  function toggleTheme() {
    const newTheme = !isDark;

    setIsDark(newTheme);

    document.documentElement.classList.toggle("dark", newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  }

  return (
    <nav className="relative z-50 flex items-center justify-between
      px-4 md:px-8 py-4 bg-white dark:bg-gray-950
      text-gray-900 dark:text-white transition-colors">

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 shrink-0">
        <Image
          src="/gym-guide-icon.png"
          alt="Gym Guide logo"
          width={42}
          height={42}
          className="object-contain"
        />

        <span className="text-xl font-extrabold tracking-tight">
          GYM <span className="text-gray-500 dark:text-gray-400">GUIDE</span>
        </span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center gap-6">
        {navigationLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={`px-3 py-2 rounded-lg transition-colors ${
              pathname === link.href
                ? "bg-gray-100 dark:bg-gray-800 font-semibold"
                : "hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="w-10 h-10 rounded-full flex items-center
            justify-center hover:bg-gray-100 dark:hover:bg-gray-800
            transition-colors text-xl"
        >
          {isDark ? "☀️" : "🌙"}
        </button>

        {/* Explore Exercises Button */}
        <Link
          href="/exercises"
          className="hidden sm:inline-flex items-center justify-center
            px-5 py-3 rounded-full bg-black text-white
            dark:bg-white dark:text-black font-semibold
            hover:opacity-80 transition-opacity"
        >
          Explore Exercises
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden w-10 h-10 flex flex-col
            items-center justify-center gap-[6px]"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          <span
            className={`w-6 h-[2px] bg-current rounded-full
              transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-[4px]" : ""
              }`}
          />

          <span
            className={`w-6 h-[2px] bg-current rounded-full
              transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-[4px]" : ""
              }`}
          />
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full
          bg-white dark:bg-gray-900 text-gray-900
          dark:text-white shadow-lg p-5 flex flex-col
          gap-2 lg:hidden">

          {navigationLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`p-3 rounded-lg ${
                pathname === link.href
                  ? "bg-gray-100 dark:bg-gray-800 font-semibold"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/exercises"
            onClick={() => setIsOpen(false)}
            className="sm:hidden mt-2 p-3 text-center rounded-full
              bg-black text-white dark:bg-white dark:text-black
              font-semibold"
          >
            Explore Exercises
          </Link>
        </div>
      )}
    </nav>
  );
}
