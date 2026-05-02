"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { projects } from "@/data/projects";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProjectsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProjectsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#141414] border-b border-[#2A2A2A]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Wordmark */}
          <Link
            href="/"
            className="font-[family-name:var(--font-dm-sans)] text-sm font-semibold tracking-wide text-[#F0EDE6] hover:text-[#FFD742] transition-colors"
          >
            Sofija Jurane
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={`font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest transition-colors ${
                isActive("/")
                  ? "text-[#FFD742]"
                  : "text-[#F0EDE6] hover:text-[#FFD742]"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest transition-colors ${
                isActive("/about")
                  ? "text-[#FFD742]"
                  : "text-[#F0EDE6] hover:text-[#FFD742]"
              }`}
            >
              About me
            </Link>

            {/* Projects dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setProjectsOpen((v) => !v)}
                className={`font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest transition-colors flex items-center gap-1 ${
                  pathname.startsWith("/projects")
                    ? "text-[#FFD742]"
                    : "text-[#F0EDE6] hover:text-[#FFD742]"
                }`}
              >
                Projects
                <svg
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  className={`transition-transform duration-200 ${projectsOpen ? "rotate-180" : ""}`}
                >
                  <path
                    d="M1 1L5 5L9 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              {projectsOpen && (
                <div className="absolute top-full mt-3 left-0 bg-[#1C1C1C] border border-[#2A2A2A] min-w-[220px] py-2">
                  {projects.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/projects/${p.slug}`}
                      className="block px-4 py-2.5 font-[family-name:var(--font-dm-sans)] text-xs text-[#F0EDE6] hover:text-[#FFD742] hover:bg-[#2A2A2A] transition-colors"
                    >
                      {p.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/work-with-me"
              className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest border border-[#FFD742] text-[#FFD742] px-4 py-2 hover:bg-[#FFD742] hover:text-[#141414] transition-colors"
            >
              Work with me
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span className="block w-6 h-px bg-[#F0EDE6]" />
            <span className="block w-6 h-px bg-[#F0EDE6]" />
            <span className="block w-4 h-px bg-[#F0EDE6]" />
          </button>
        </div>
      </header>

      {/* Mobile full-screen overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-[#141414] flex flex-col transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-16">
          <span className="font-[family-name:var(--font-dm-sans)] text-sm font-semibold tracking-wide text-[#F0EDE6]">
            Sofija Jurane
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="text-[#F0EDE6] hover:text-[#FFD742] transition-colors"
            aria-label="Close menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 flex flex-col justify-center px-8 gap-2">
          {[
            { href: "/", label: "Home" },
            { href: "/about", label: "About me" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`font-[family-name:var(--font-instrument-serif)] text-4xl py-3 transition-colors ${
                isActive(href)
                  ? "text-[#FFD742]"
                  : "text-[#F0EDE6] hover:text-[#FFD742]"
              }`}
            >
              {label}
            </Link>
          ))}

          <div>
            <button
              onClick={() => setMobileProjectsOpen((v) => !v)}
              className={`font-[family-name:var(--font-instrument-serif)] text-4xl py-3 flex items-center gap-3 transition-colors w-full text-left ${
                pathname.startsWith("/projects")
                  ? "text-[#FFD742]"
                  : "text-[#F0EDE6] hover:text-[#FFD742]"
              }`}
            >
              Projects
              <svg
                width="16"
                height="10"
                viewBox="0 0 10 6"
                fill="none"
                className={`transition-transform duration-200 ${mobileProjectsOpen ? "rotate-180" : ""}`}
              >
                <path
                  d="M1 1L5 5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {mobileProjectsOpen && (
              <div className="pl-6 flex flex-col gap-1 pb-2">
                {projects.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    className="font-[family-name:var(--font-dm-sans)] text-base text-[#888880] hover:text-[#FFD742] py-1.5 transition-colors"
                  >
                    {p.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/work-with-me"
            className={`font-[family-name:var(--font-instrument-serif)] text-4xl py-3 transition-colors ${
              isActive("/work-with-me")
                ? "text-[#FFD742]"
                : "text-[#F0EDE6] hover:text-[#FFD742]"
            }`}
          >
            Work with me
          </Link>
        </nav>

        <div className="px-8 pb-10">
          <a
            href="mailto:sofijajurane@gmail.com"
            className="font-[family-name:var(--font-dm-sans)] text-sm text-[#888880]"
          >
            sofijajurane@gmail.com
          </a>
        </div>
      </div>
    </>
  );
}
