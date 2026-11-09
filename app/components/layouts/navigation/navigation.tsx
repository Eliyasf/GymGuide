"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function Navigation() {
  const pathname = usePathname();
  const navigationLinks = [
    { name: "Home", href: "/" },
    { name: "Exercises", href: "/exercises" },
    { name: "Workout Guide", href: "/workoutguide" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className=" text-background p-4 flex justify-center space-x-8">
      {navigationLinks.map((link) => (
        <Link key={link.name} href={link.href} className={`p-2 position-sticky hover:bg-gray-200 hover:p-2 hover:rounded-md transition-all duration-300 ${pathname === link.href ? "bg-gray-200 rounded-md" : ""}`}>
          {link.name}
        </Link>
      ))}
    </nav>
  );
}
