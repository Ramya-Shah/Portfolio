"use client";

import { experienceData, educationList } from "../utils";

export const Experience = () => {
  return (
    <section className="border-t border-[#D9DEE6] py-12 flex flex-col gap-10 w-full">
      <div>
        <p className="text-sm font-semibold text-[#5A6377]">Career &amp; Engineering Systems</p>
        <h2 className="font-display mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">
          Work Experience &amp; Education
        </h2>
        <p className="mt-3 text-base text-[#5A6377] max-w-[60ch] leading-relaxed">
          Production systems, internal data platforms, and high-throughput engineering delivered in industry.
        </p>
      </div>

      {experienceData.map((exp, expIdx) => (
        <article key={`exp-${expIdx}`} className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 lg:gap-12">
          <header>
            <h3 className="font-display text-2xl font-semibold tracking-tight">{exp.company}</h3>
            <p className="mt-1 text-base font-semibold">{exp.role}</p>
            {exp.department && <p className="text-sm text-[#5A6377]">{exp.department}</p>}
            <p className="mt-3 text-sm font-semibold text-[#2D4FD6]">{exp.period}</p>
            <p className="text-sm text-[#5A6377]">{exp.location}</p>
          </header>

          <div className="flex flex-col gap-6">
            <p className="text-base leading-relaxed text-[#1A2133]/85 max-w-[70ch]">{exp.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
              {exp.systems.map((sys, sysIdx) => (
                <div key={`sys-${sysIdx}`} className="border-t border-[#D9DEE6] pt-4">
                  <h4 className="font-display text-lg font-semibold">{sys.name}</h4>
                  <p className="mt-1.5 text-sm text-[#5A6377] leading-relaxed">{sys.summary}</p>
                  {sys.metrics && sys.metrics.length > 0 && (
                    <ul className="mt-3 flex flex-col gap-1.5 list-disc pl-4 marker:text-[#2D4FD6]">
                      {sys.metrics.map((metric, mIdx) => (
                        <li key={`m-${mIdx}`} className="text-sm font-medium">
                          {metric}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-[#5A6377] mr-1">Technologies:</span>
              {exp.technologies.map((tech, tIdx) => (
                <span key={`t-${tIdx}`} className="px-2.5 py-1 rounded-md bg-white ring-1 ring-[#D9DEE6] text-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}

      <article className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 lg:gap-12">
        <header>
          <h3 className="font-display text-2xl font-semibold tracking-tight">Education &amp; Academic Honors</h3>
          <p className="mt-1 text-sm text-[#5A6377]">
            Foundations in computer systems, algorithms, and computational science.
          </p>
        </header>
        <ul className="flex flex-col">
          {educationList.map((edu, eIdx) => (
            <li
              key={`edu-${eIdx}`}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6 border-t border-[#D9DEE6] py-4 first:border-t-0 first:pt-0"
            >
              <div>
                <p className="font-semibold">{edu.career}</p>
                <p className="text-sm text-[#5A6377]">{edu.description}</p>
              </div>
              <p className="text-sm font-semibold text-[#2D4FD6] flex-shrink-0">{edu.years}</p>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
};
