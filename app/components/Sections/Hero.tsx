"use client";

import Reveal from "../Reveal";
import { Press_Start_2P } from "next/font/google";

const minecraft = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="
        relative
        min-h-screen
        flex flex-col items-center justify-center
        text-center
        px-6
        overflow-hidden
        
        /* sky → grass gradient */
        bg-gradient-to-b
        from-sky-300
        via-green-300
        to-green-500
      "
    >
      <div
        className="
          absolute inset-0 opacity-20 pointer-events-none
          [background-size:32px_32px]
          [background-image:linear-gradient(to_right,rgba(0,0,0,0.1)_1px,transparent_1px),
                             linear-gradient(to_bottom,rgba(0,0,0,0.1)_1px,transparent_1px)]
        "
      />

      <Reveal>
        <div
          className="
            bg-green-600
            border-[6px] border-green-800
            shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]
            px-10 py-12
          "
        >
          {/* Minecraft font */}
          <h1
            className={`
              ${minecraft.className}
              text-2xl md:text-4xl
              text-white
              leading-snug
            `}
          >
            HELLO! I'M DEBI
          </h1>

          <p className="mt-6 text-green-100 font-mono text-sm md:text-base">
            Welcome to my Personal Webpage!!!
            <br />Submitted to: Sir John Roy Geralde
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.4}>
        <a
          href="#about"
          className="
            mt-14
            px-6 py-3
            bg-stone-700 text-white
            border-4 border-stone-900
            shadow-[4px_4px_0_0_rgba(0,0,0,0.7)]
            font-mono
            
            hover:translate-x-[2px]
            hover:translate-y-[2px]
            hover:shadow-none
            
            transition
          "
        >
          Enter World
        </a>
      </Reveal>

      <div className="absolute top-20 left-20 w-8 h-8 bg-green-700 animate-bounce" />
      <div className="absolute bottom-32 right-24 w-6 h-6 bg-stone-600 animate-pulse" />
      <div className="absolute top-40 right-10 w-5 h-5 bg-green-800 animate-ping" />
    </section>
  );
}