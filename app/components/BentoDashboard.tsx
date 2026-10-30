"use client";

import Link from "next/link";
import Image from "next/image";
import { whoAmIData, contactData, ProjectList } from "../utils";

const highlightTitles = ["Snap-to-Pay", "CodePulse", "AlphaForge"];

const proofPoints = [
  { value: "986/s", label: "Throughput" },
  { value: "2,250+", label: "Restatements" },
  { value: "528K+", label: "Edge Users" },
  { value: "8.6", label: "Honours CPI" },
];

export const BentoDashboard = () => {
  const { fullName } = whoAmIData;
  const { github, linkedIn } = contactData;
  const highlights = highlightTitles
    .map((t) => ProjectList.find((p) => p.title === t))
    .filter(Boolean) as typeof ProjectList;

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="pt-12 sm:pt-16 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 md:gap-14 items-end">
          <div>
            <h1
              className="font-display text-[22vw] sm:text-[150px] lg:text-[184px] leading-[0.95] tracking-[-0.01em] font-extrabold"
              style={{ fontVariationSettings: '"wdth" 75, "opsz" 96' }}
            >
              Ramya
              <br />
              Shah
            </h1>
            <p className="mt-8 text-sm font-semibold text-[#5A6377]">Software Engineer, Bangalore</p>
            <p className="font-display mt-3 text-2xl sm:text-[32px] leading-[1.18] font-medium max-w-[26ch]">
              Engineering High-Throughput Systems with Distributed Queues &amp; AI Architecture.
            </p>
            <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#5A6377] max-w-[56ch]">
              Building reliable backend platforms, runtime telemetry SDKs, and production data workflows with high
              ownership and mathematical rigor.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/projects"
                className="rounded-full bg-[#2D4FD6] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#1A2133] transition-colors"
              >
                Explore Systems
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-[#1A2133]/25 px-6 py-3 text-[15px] font-semibold hover:border-[#1A2133] transition-colors"
              >
                Get In Touch
              </Link>
              <a href={github} target="_blank" rel="noopener noreferrer" className="text-[15px] font-semibold underline decoration-[#1A2133]/30 underline-offset-4 hover:decoration-[#2D4FD6]">
                GitHub
              </a>
              <a href={linkedIn} target="_blank" rel="noopener noreferrer" className="text-[15px] font-semibold underline decoration-[#1A2133]/30 underline-offset-4 hover:decoration-[#2D4FD6]">
                LinkedIn
              </a>
            </div>
          </div>

          <div className="relative w-full max-w-[340px] md:w-[300px] lg:w-[340px] aspect-[4/5] rounded-[28px] overflow-hidden bg-[#E3E8FA] mx-auto md:mx-0">
            <Image src="/profile.jpg" alt={fullName} fill priority sizes="(max-width: 768px) 90vw, 340px" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Background & credentials */}
      <section className="border-t border-[#D9DEE6] py-12 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-[#5A6377]">Background &amp; Academic Credentials</p>
          <h2 className="font-display mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            DA-IICT, B.Tech. (Hons.) in ICT
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5A6377] max-w-[60ch]">
            Minor in Computational Science, <strong className="text-[#1A2133] font-semibold">CPI: 8.6</strong>, JEE Advanced AIR 2181,
            JEE Mains AIR 1508, Winner of IEEE Tic-Tech-Toe 2025 among 150+ teams. Focused on rigorous systems
            fundamentals, concurrency, and high-performance databases.
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 self-center">
          {proofPoints.map((p) => (
            <div key={p.label}>
              <dt className="text-sm text-[#5A6377]">{p.label}</dt>
              <dd className="font-display text-4xl font-semibold tracking-tight">{p.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Project highlights */}
      <section className="border-t border-[#D9DEE6] py-12">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">Projects</h2>
          <Link href="/projects" className="text-[15px] font-semibold text-[#2D4FD6] hover:text-[#1A2133]">
            View All {ProjectList.length} Projects
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {highlights.map((p) => {
            const live = p.websiteUrl && p.websiteUrl !== "NONE";
            return (
              <a key={p.title} href={live ? p.websiteUrl : p.githubUrl} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#E3E8FA] ring-1 ring-[#D9DEE6]">
                  <Image src={p.imgUrl} alt={p.title} fill sizes="(max-width: 640px) 90vw, 33vw" className="object-cover object-top" />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="font-display text-lg font-semibold group-hover:text-[#2D4FD6] transition-colors">{p.title}</span>
                  {live && <span className="text-xs font-semibold text-[#2D4FD6]">Live</span>}
                </div>
                <p className="text-sm text-[#5A6377] leading-snug">{p.subtitle}</p>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
};
