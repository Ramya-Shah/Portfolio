"use client";

import Link from "next/link";
import { BentoDashboard } from "../BentoDashboard";
import { Experience } from "../Experience";
import { Tooltip } from "@nextui-org/tooltip";
import { techonologyIconList, whoAmIData, contactData } from "@/app/utils";
import IconComponent from "../ui/IconComponent";
import { iconType } from "@/app/types";

export default function About() {
  const { whoAmI, quote } = whoAmIData;
  const { email, github, linkedIn } = contactData;

  const skillGroups = [
    {
      category: "Languages",
      skills: ["Python", "TypeScript", "C++", "Java", "Golang", "JavaScript", "SQL"],
    },
    {
      category: "Backend & Distributed",
      skills: ["Node.js", "Fastify", "FastAPI", "Express", "Celery", "WebSockets", "Socket.IO", "Zod", "Docker", "Kubernetes", "Kafka", "WebRTC"],
    },
    {
      category: "Databases & Storage",
      skills: ["PostgreSQL", "Redis", "ClickHouse", "DuckDB", "MongoDB", "Prisma"],
    },
    {
      category: "AI & GenAI",
      skills: ["LangGraph", "LangChain", "Claude API", "OpenAI API", "Gemini API", "MCP / FastMCP", "Databricks Genie", "PyTorch", "scikit-learn", "Prompt Engineering"],
    },
    {
      category: "Frontend & UI",
      skills: ["React", "Next.js", "Tailwind CSS", "Shadcn UI"],
    },
    {
      category: "Cloud & Payments",
      skills: ["GCP", "AWS EC2", "Vercel", "Caddy", "Nginx", "GitHub Actions", "Razorpay"],
    },
    {
      category: "Testing & Architecture",
      skills: ["Jest", "Vitest", "Swagger", "Idempotent ETL"],
    },
  ];

  return (
    <div className="flex flex-col w-full">
      <BentoDashboard />

      <Experience />

      {/* Skills */}
      <section className="border-t border-[#D9DEE6] py-12 flex flex-col gap-8">
        <div>
          <p className="text-sm font-semibold text-[#5A6377]">Stack &amp; Capabilities</p>
          <h2 className="font-display mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">
            Skills &amp; Technologies
          </h2>
          <p className="mt-3 text-base text-[#5A6377] max-w-[60ch] leading-relaxed">
            Core technologies and distributed engines utilized across production workflows.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {techonologyIconList.map(({ name, icon }: iconType) => (
            <Tooltip
              key={`technology-item-${name}`}
              content={name}
              placement="top"
              className="bg-[#1A2133] text-white text-xs font-semibold px-3 py-1 rounded-md"
            >
              <div
                tabIndex={0}
                aria-label={name}
                className="p-3 rounded-xl bg-white ring-1 ring-[#D9DEE6] hover:ring-[#2D4FD6] transition-shadow flex items-center justify-center"
              >
                <IconComponent icon={icon} />
              </div>
            </Tooltip>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-7">
          {skillGroups.map((group, gIdx) => (
            <div key={`group-${gIdx}`} className="border-t border-[#D9DEE6] pt-4">
              <h3 className="font-display text-lg font-semibold">{group.category}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map((skill, sIdx) => (
                  <span key={`skill-${sIdx}`} className="px-2.5 py-1 rounded-md bg-white ring-1 ring-[#D9DEE6] text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering mindset */}
      <section className="border-t border-[#D9DEE6] py-12 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-[#5A6377]">Engineering Mindset</p>
          <h2 className="font-display mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            High Ownership, Rigorous Validation &amp; End-to-End Systems
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5A6377] max-w-[64ch]">{whoAmI}</p>
        </div>
        <figure className="self-center border-l-4 border-[#2D4FD6] pl-6">
          <figcaption className="text-sm font-semibold text-[#5A6377]">Core Principle</figcaption>
          <blockquote className="font-display mt-2 text-2xl sm:text-[28px] font-medium leading-snug">
            &ldquo;{quote}&rdquo;
          </blockquote>
        </figure>
      </section>

      {/* Contact */}
      <section className="rounded-[28px] bg-[#1A2133] text-white px-7 py-10 sm:px-12 sm:py-14 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="text-sm font-semibold text-white/60">Have a question?</p>
          <Link
            href="/contact"
            className="font-display mt-2 inline-block text-5xl sm:text-7xl font-bold tracking-tight hover:text-[#AFC0FF] transition-colors"
            style={{ fontVariationSettings: '"wdth" 75' }}
          >
            Contact Me
          </Link>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
          <a href={`mailto:${email}?subject=Opportunity Inquiry`} className="underline decoration-white/30 underline-offset-4 hover:decoration-white">
            Email
          </a>
          <a href={github} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">
            GitHub
          </a>
          <a href={linkedIn} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">
            LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}
