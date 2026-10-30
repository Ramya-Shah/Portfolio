"use client";

import { contactData } from "@/app/utils";
import { Form } from "../components/Form";
import { MailSVG, GithubSVG, LinkedInSVG } from "../components/ui/icons/";

export default function Contact() {
  const { email, github, linkedIn } = contactData;

  const channels = [
    { name: "Email", note: "Direct Inquiry", href: `mailto:${email}?subject=Opportunity Inquiry`, action: email, icon: <MailSVG size={22} color="#2D4FD6" />, external: false },
    { name: "GitHub", note: "Open Source Code", href: github, action: "View Code Repositories", icon: <GithubSVG size={22} color="#1A2133" />, external: true },
    { name: "LinkedIn", note: "Professional Profile", href: linkedIn, action: "Connect Profile", icon: <LinkedInSVG size={22} color="#0A66C2" />, external: true },
  ];

  return (
    <section className="px-4 sm:px-6 pt-10 pb-20 max-w-6xl m-auto grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16">
      <div>
        <p className="text-sm font-semibold text-[#5A6377]">Get In Touch</p>
        <h1 className="font-display mt-2 text-4xl sm:text-6xl font-bold tracking-tight leading-[1.02]" style={{ fontVariationSettings: '"wdth" 75' }}>
          Let&apos;s Build Something Together
        </h1>
        <p className="mt-4 text-base sm:text-[17px] text-[#5A6377] max-w-[52ch] leading-relaxed">
          Open to discuss distributed systems, backend infrastructure, and AI engineering opportunities.
        </p>

        <ul className="mt-10 flex flex-col">
          {channels.map((c) => (
            <li key={c.name} className="border-t border-[#D9DEE6] last:border-b">
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-4 py-5"
              >
                <span className="w-11 h-11 rounded-xl bg-white ring-1 ring-[#D9DEE6] flex items-center justify-center flex-shrink-0">
                  {c.icon}
                </span>
                <span className="flex flex-col min-w-0">
                  <span className="font-display text-lg font-semibold">{c.name}</span>
                  <span className="text-sm text-[#5A6377]">{c.note}</span>
                </span>
                <span className="ml-auto text-sm font-semibold text-[#2D4FD6] group-hover:text-[#1A2133] truncate">{c.action}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-[28px] bg-white ring-1 ring-[#D9DEE6] p-7 sm:p-10 self-start">
        <Form />
      </div>
    </section>
  );
}
