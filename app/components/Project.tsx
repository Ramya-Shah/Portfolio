"use client";

import Image from "next/image";
import { TechnologyType, ProjectType } from "../types";
import { GithubSVG, LinkSVG } from "./ui/icons";

export const Project = (project: ProjectType) => {
  const {
    description,
    title,
    subtitle,
    icon,
    imgUrl,
    videoUrl,
    technologies,
    githubUrl,
    websiteUrl,
    metricBadge,
  } = project;

  const hasLiveUrl = websiteUrl && websiteUrl !== "" && websiteUrl !== "NONE";

  return (
    <article className="flex flex-col">
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#E3E8FA] ring-1 ring-[#D9DEE6]">
        {videoUrl ? (
          <video className="w-full h-full object-cover" autoPlay loop muted playsInline src={videoUrl} />
        ) : (
          <Image src={imgUrl} alt={title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top" />
        )}
      </div>

      <div className="mt-5 flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-white ring-1 ring-[#D9DEE6] flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="font-display text-2xl font-semibold tracking-tight">{title}</h3>
            {metricBadge && <span className="text-sm font-semibold text-[#2D4FD6]">{metricBadge}</span>}
          </div>
          <p className="text-sm font-medium text-[#5A6377]">{subtitle}</p>
        </div>
      </div>

      <p className="mt-4 text-[15px] text-[#1A2133]/85 leading-relaxed line-clamp-4">{description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {technologies.map(({ name }: TechnologyType, idx: number) => (
          <span key={`tech-${idx}`} className="px-2.5 py-1 rounded-md bg-white ring-1 ring-[#D9DEE6] text-sm">
            {name}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {hasLiveUrl ? (
          <a
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#2D4FD6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A2133] transition-colors flex items-center gap-2"
          >
            <LinkSVG size={15} color="#FFFFFF" />
            <span>Live Demo</span>
          </a>
        ) : (
          <span className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#5A6377] bg-[#E9ECF1]">Production System</span>
        )}
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[#1A2133]/25 px-5 py-2.5 text-sm font-semibold hover:border-[#1A2133] transition-colors flex items-center gap-2"
        >
          <GithubSVG size={16} color="currentColor" />
          <span>Source</span>
        </a>
      </div>
    </article>
  );
};
