"use client";

import { useState } from "react";
import { ProjectList } from "@/app/utils";
import { ProjectType, ProjectCategory } from "@/app/types";
import { Project } from "../components/Project";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("all");

  const categories: { key: ProjectCategory; label: string; count: number }[] = [
    {
      key: "all",
      label: "All Systems",
      count: ProjectList.length,
    },
    {
      key: "systems",
      label: "Distributed & Backend",
      count: ProjectList.filter((p) => p.category === "systems").length,
    },
    {
      key: "ai",
      label: "AI & GenAI",
      count: ProjectList.filter((p) => p.category === "ai").length,
    },
    {
      key: "mobile",
      label: "Mobile Apps",
      count: ProjectList.filter((p) => p.category === "mobile").length,
    },
    {
      key: "fullstack",
      label: "Full-Stack & Web",
      count: ProjectList.filter((p) => p.category === "fullstack").length,
    },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? ProjectList
      : ProjectList.filter((project) => project.category === selectedCategory);

  return (
    <section className="px-4 sm:px-6 pt-10 pb-20 max-w-6xl m-auto flex flex-col gap-10">
      <div>
        <p className="text-sm font-semibold text-[#5A6377]">Engineering Catalog</p>
        <h1 className="font-display mt-2 text-4xl sm:text-6xl font-bold tracking-tight" style={{ fontVariationSettings: '"wdth" 75' }}>
          Featured Systems &amp; Projects
        </h1>
        <p className="mt-3 text-base sm:text-[17px] text-[#5A6377] max-w-[60ch] leading-relaxed">
          High-throughput engines, telemetry SDKs, live AI products with payments, and AI agent architectures.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.key;
          return (
            <button
              key={`cat-${cat.key}`}
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors flex items-center gap-2 ${
                isActive
                  ? "bg-[#1A2133] text-white"
                  : "bg-white ring-1 ring-[#D9DEE6] text-[#1A2133]/80 hover:ring-[#2D4FD6] hover:text-[#2D4FD6]"
              }`}
            >
              <span>{cat.label}</span>
              <span className={isActive ? "text-white/60" : "text-[#5A6377]"}>{cat.count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14 w-full">
        {filteredProjects.map((project: ProjectType) => (
          <Project key={`project-item-${project.title}`} {...project} />
        ))}
      </div>
    </section>
  );
}
