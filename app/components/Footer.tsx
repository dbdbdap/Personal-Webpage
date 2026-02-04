"use client";

import Link from "next/link";
import { Press_Start_2P } from "next/font/google";

const minecraft = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
});

export default function Footer() {
  return (
    <footer className="border-t-4 border-green-900 bg-green-800 shadow-[0_-4px_0_0_rgba(0,0,0,0.6)]">
      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col items-center gap-4 text-sm text-yellow-200">
        
        <div className="flex gap-4">
          {[
            { name: "Facebook", href: "https://www.facebook.com/share/1AVW232Jpv/" },
            { name: "Instagram", href: "https://www.instagram.com/dbdbdap_?igsh=MWtvN2t2bm51Zmxjcw==" },
            { name: "Twitter", href: "https://x.com/dbdbdb15075839" },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              target="_blank"
              className={`
                ${minecraft.className}
                bg-green-700
                px-3 py-1
                rounded-sm
                border-2 border-green-900
                shadow-[0_3px_0_0_rgba(0,0,0,0.7)]
                hover:bg-green-600
                active:translate-y-[2px] active:shadow-[0_1px_0_0_rgba(0,0,0,0.7)]
                transition
              `}
            >
              {item.name.toUpperCase()}
            </Link>
          ))}
        </div>

        <p className={`${minecraft.className} mt-4 text-yellow-200`}>
          © {new Date().getFullYear()} Debi Josh Dimalanta. Built with Next.js & Tailwind.
        </p>
      </div>
    </footer>
  );
}