"use client";

import Reveal from "../Reveal";
import { Press_Start_2P } from "next/font/google";

const minecraft = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
});

type Project = {
  title: string;
  description: string;
};

const projects: Project[] = [
  { title: "NiHao: DUI", 
    description: "A Java-based task tracking system that manages activities, deadlines, and user workflows with mysql database and an intuitive console interface" },
  { title: "Calculator", 
    description: "A responsive web application featuring multiple calculators built with HTML, CSS, and JavaScript." },
  { title: "Game Management System", 
    description: "A simple console-based marketplace inspired by Steam that allows users to browse, buy, and sell games, manage inventory, and track transactions." },
  { title: "Kanban Board", 
    description: "A drag-and-drop task management board with categories, local storage persistence, and dynamic card organization to streamline productivity." },
    { title: "School Registration System", 
    description: "A Java GUI-based school registration system integrated with MySQL for managing student records, enrollments, and course information." }
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="
        relative
        min-h-screen
        flex flex-col items-center justify-center
        px-6
        bg-gradient-to-b
        from-green-600
        to-green-800
        text-white
      "
    >
      <div
        className="
          absolute inset-0 opacity-20 pointer-events-none
          [background-size:28px_28px]
          [background-image:linear-gradient(to_right,rgba(0,0,0,0.15)_1px,transparent_1px),
                             linear-gradient(to_bottom,rgba(0,0,0,0.15)_1px,transparent_1px)]
        "
      />

      <Reveal>
        <h2
          className={`
            ${minecraft.className}
            text-xl md:text-2xl
            mb-12
            tracking-wider
          `}
        >
          PROJECT INVENTORY
        </h2>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3 max-w-5xl w-full">
        {projects.map((project, index) => (
          <Reveal key={index} delay={index * 0.12}>
            <div
              className="
                bg-green-700
                border-[5px] border-green-900
                shadow-[6px_6px_0_0_rgba(0,0,0,0.6)]
                p-6
                
                hover:-translate-y-1
                hover:shadow-[8px_8px_0_0_rgba(0,0,0,0.8)]
                transition
              "
            >
              <h3
                className={`
                  ${minecraft.className}
                  text-xs md:text-sm
                  text-yellow-200
                `}
              >
                {project.title.toUpperCase()}
              </h3>

              <p className="mt-4 text-green-100 font-mono text-sm">
                {project.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}