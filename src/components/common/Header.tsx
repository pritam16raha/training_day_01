"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Phone, Search, Menu, X } from "lucide-react";
import clsx from "clsx";
import logo from "@/assets/images/logo.png";

const nav = [
  { label: "Who we are", href: "/who-we-are" },
  { label: "What we do", href: "/what-we-do" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur supports-[backdrop-filter]:bg-black/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={logo}
            alt="Blackcoffer"
            width={132}
            height={28}
            priority
            className="h-7 w-auto"
          />
        </Link>

        <nav className="ml-6 hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group inline-flex items-center gap-1 text-sm text-neutral-200 hover:text-white"
            >
              <span>{item.label}</span>
              <ChevronDown
                size={16}
                className="opacity-70 transition group-hover:opacity-100"
              />
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-3 lg:flex">
          <button
            aria-label="Search"
            className="rounded-md p-2 text-neutral-300 hover:bg-white/10 hover:text-white"
          >
            <Search size={18} />
          </button>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/20 hover:text-white transition"
          >
            <Phone size={16} />
            Contact Us
          </Link>
        </div>

        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <button
            aria-label="Search"
            className="rounded-md p-2 text-neutral-300 hover:bg-white/10 hover:text-white"
          >
            <Search size={18} />
          </button>
          <button
            aria-label="Toggle Menu"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 text-neutral-300 hover:bg-white/10 hover:text-white"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={clsx(
          "lg:hidden border-t border-white/10 bg-black/90 backdrop-blur transition-[max-height] duration-300 overflow-hidden",
          open ? "max-h-80" : "max-h-0"
        )}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6 lg:px-8">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-md px-2 py-2 text-sm text-neutral-200 hover:bg-white/10 hover:text-white"
            >
              {item.label}
              <ChevronDown size={16} className="opacity-70" />
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/20 hover:text-white transition"
          >
            <Phone size={16} />
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
