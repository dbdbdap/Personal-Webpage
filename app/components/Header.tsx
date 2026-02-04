"use client";

import Link from "next/link";
import { Press_Start_2P } from "next/font/google";

const minecraft = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
});

export default function Header() {
  const navItems = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-gray-200 border-b-4 border-gray-400 shadow-[0_4px_0_0_rgba(0,0,0,0.6)]">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        
        <Link
          href="/"
          className={`${minecraft.className} text-lg font-bold text-gray-800`}
        >
          Applications Development and Emerging Technologies
        </Link>

        <div className="flex items-center gap-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`
                ${minecraft.className}
                relative
                px-4 py-2
                bg-gray-300
                border-2 border-gray-500
                shadow-[0_3px_0_0_rgba(0,0,0,0.7)]
                rounded-sm
                hover:bg-gray-400
                active:translate-y-[2px] active:shadow-[0_1px_0_0_rgba(0,0,0,0.7)]
                transition
              `}
            >
              {item.name.toUpperCase()}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}