"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface RouteProps {
  label: string;
  url: string;
}

const routes: RouteProps[] = [
  { label: "About", url: "/" },
  { label: "Projects", url: "/projects" },
  { label: "Contact", url: "/contact" },
];

export const NavbarSection = () => {
  const pathname = usePathname();

  return (
    <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-2">
      <div className="flex items-center justify-between gap-4 border-b border-[#D9DEE6] pb-4">
        <Link href="/" className="font-display whitespace-nowrap text-lg sm:text-xl font-bold tracking-tight text-[#1A2133] hover:text-[#2D4FD6] transition-colors">
          Ramya Shah
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {routes.map((route) => {
            const isActive = pathname === route.url;
            return (
              <Link
                key={route.url}
                href={route.url}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm sm:text-[15px] font-semibold px-2.5 sm:px-3 py-1.5 rounded-full transition-colors ${
                  isActive
                    ? "bg-[#1A2133] text-white"
                    : "text-[#1A2133]/75 hover:text-[#2D4FD6]"
                }`}
              >
                {route.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
