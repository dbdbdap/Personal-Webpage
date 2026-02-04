"use client";

import Reveal from "../Reveal";
import { Press_Start_2P } from "next/font/google";

const minecraft = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
});

export default function Contact() {
  return (
    <section
      id="contact"
      className="
        relative
        min-h-screen
        flex items-center justify-center
        px-6
        bg-gradient-to-b
        from-yellow-200
        via-yellow-300
        to-yellow-400
        overflow-hidden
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
            bg-yellow-500
            border-[6px] border-yellow-700
            shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]
            px-10 py-12
            max-w-3xl
            text-center
          "
        >
          <h2
            className={`
              ${minecraft.className}
              text-3xl md:text-4xl
              text-white
              mb-6
            `}
          >
            CONTACT ME
          </h2>

          <p className="text-green-900 font-mono text-sm md:text-base leading-relaxed">
            Want to say hi? Shoot me an email or check out my GitHub!
          </p>

          <div className="mt-6 flex flex-col md:flex-row justify-center gap-4">
            <a
              href="mailto:ddimalanta@addu.edu.ph"
              className="
                bg-yellow-700 hover:bg-yellow-600
                text-white px-4 py-2 rounded-lg
                shadow-[4px_4px_0_0_rgba(0,0,0,0.7)]
                transition
                font-mono
              "
            >
              Email Me
            </a>

            <a
              href="https://github.com/dbdbdap"
              target="_blank"
              className="
                bg-yellow-700 hover:bg-yellow-600
                text-white px-4 py-2 rounded-lg
                shadow-[4px_4px_0_0_rgba(0,0,0,0.7)]
                transition
                font-mono
              "
            >
              GitHub
            </a>
          </div>
        </div>
      </Reveal>

      <div className="absolute top-20 left-20 w-8 h-8 bg-yellow-600 animate-bounce" />
      <div className="absolute bottom-32 right-24 w-6 h-6 bg-yellow-700 animate-pulse" />
      <div className="absolute top-40 right-10 w-5 h-5 bg-yellow-500 animate-ping" />
    </section>
  );
}