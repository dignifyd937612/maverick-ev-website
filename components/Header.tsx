"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions/" },
  { label: "How We Work", href: "/how-we-work/" },
  { label: "Partnerships", href: "/partnerships/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Contact", href: "/contact/" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-[99] w-full bg-transparent">
      <div className="mx-auto grid w-full max-w-[1300px] grid-cols-[20%_59.333%_20%] items-center max-[767px]:grid-cols-[50%_50%]">
        <Link
          href="/"
          aria-label="Maverick EV home"
          className="inline-flex w-max items-center p-5"
        >
          <Image
            src="/images/maverick-logo.png"
            alt="Maverick EV"
            width={1600}
            height={860}
            priority
            className="block h-auto w-[115px] max-[1024px]:w-[100px] max-[767px]:w-[80px]"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center justify-center gap-[27px] p-[10px] whitespace-nowrap max-[1024px]:gap-[14px] max-[767px]:hidden"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="font-body text-[16px] font-normal text-white transition-colors duration-300 hover:text-maverick-primary max-[1024px]:text-[12px]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end p-[10px] max-[767px]:justify-center max-[767px]:justify-self-stretch">
          <Link
            href="/contact/"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-maverick-green-dark px-[30px] py-4 font-body text-[16px] font-normal leading-none whitespace-nowrap text-white shadow-[0_0_10px_#6A9A1E] transition-shadow duration-300 hover:shadow-[0_0_10px_#94C744] max-[1024px]:px-2 max-[1024px]:text-[12px] max-[767px]:hidden"
          >
            Partner With Us →
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="maverick-mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="hidden items-center justify-center border-0 bg-transparent p-[0.35em] text-maverick-primary max-[767px]:inline-flex"
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                className="h-[25px] w-[25px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-[25px] w-[25px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="maverick-mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute top-full left-0 z-[100] mt-[10px] flex w-full flex-col bg-maverick-dark-green"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-[#C4C4C4] px-[15px] py-[7px] font-body text-[14px] font-normal text-white last:border-b-0 hover:text-maverick-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}