"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/", active: true },
  { name: "Packages", href: "#packages", active: false },
  { name: "About us", href: "#about", active: false },
  { name: "Blog", href: "#blog", active: false },
  { name: "Contact", href: "#contact", active: false },
];

// WhatsApp Icon Component
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-50 px-4 pt-[19px] pb-4 sm:px-[35px]">
      {/* Main navbar container with glass effect */}
      <nav
        className="relative mx-auto flex h-[84px] max-w-[1370px] items-center justify-between rounded-[50px] px-6 sm:px-10"
        style={{
          background: "linear-gradient(108.74deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 100%)",
          backdropFilter: "blur(100px)",
          WebkitBackdropFilter: "blur(100px)",
          boxShadow: "0px 0px 50px -25px #00000080",
        }}
      >
        {/* Gradient border overlay */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[50px]"
          style={{
            padding: "1px",
            background: "linear-gradient(108.74deg, rgba(105, 120, 255, 0.188) 0%, rgba(255, 255, 255, 0.36) 36.46%, rgba(255, 255, 255, 0.2) 73.96%, rgba(13, 220, 170, 0.164) 100%)",
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        {/* Logo - positioned left */}
        <Link
          href="/"
          className="relative z-10 flex shrink-0 items-center"
        >
          <Image
            src="/logos/Layer_1.png"
            alt="Pella Force"
            width={150}
            height={40}
            className="h-6 w-auto object-contain brightness-150 sm:h-8"
          />
        </Link>

        {/* Desktop Nav - centered */}
        <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "transition-colors hover:text-gold whitespace-nowrap",
                item.active ? "text-gold" : "text-white/70"
              )}
              style={{
                fontFamily: "'Satoshi', sans-serif",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "100%",
                letterSpacing: "0%",
              }}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Right side - WhatsApp and CTA button */}
        <div className="relative z-10 hidden items-center gap-3 lg:flex">
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-green-500/50 hover:text-green-500"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>

          {/* Activate the Force button */}
          <Link
            href="#contact"
            className="relative flex h-[39px] w-[156px] items-center justify-center rounded-[50px] text-sm font-medium text-black transition-all hover:opacity-90"
            style={{
              background: "linear-gradient(108.74deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.6) 100%)",
              backdropFilter: "blur(100px)",
              WebkitBackdropFilter: "blur(100px)",
              boxShadow: "0px 0px 50px -25px #00000080",
            }}
          >
            {/* Gradient border for button */}
            <div
              className="pointer-events-none absolute inset-0 rounded-[50px]"
              style={{
                padding: "1px",
                background: "linear-gradient(108.74deg, rgba(105, 120, 255, 0.094) 0%, rgba(255, 255, 255, 0.18) 36.46%, rgba(255, 255, 255, 0.1) 73.96%, rgba(13, 220, 170, 0.082) 100%)",
                WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />
            Activate the Force
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="relative z-10 flex h-10 w-10 items-center justify-center lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="h-5 w-5 text-white" />
          ) : (
            <Menu className="h-5 w-5 text-white" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="mx-auto mt-2 max-w-[1370px] rounded-3xl border border-white/10 px-6 py-6 lg:hidden"
          style={{
            background: "linear-gradient(108.74deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)",
            backdropFilter: "blur(100px)",
            WebkitBackdropFilter: "blur(100px)",
          }}
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "transition-colors",
                  item.active ? "text-gold" : "text-white/70"
                )}
                style={{
                  fontFamily: "'Satoshi', sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "100%",
                }}
              >
                {item.name}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-3">
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-green-500/50 hover:text-green-500"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <Link
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="relative flex h-[39px] w-[156px] items-center justify-center rounded-[50px] text-sm font-medium text-black"
                style={{
                  background: "linear-gradient(108.74deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.6) 100%)",
                  backdropFilter: "blur(100px)",
                  WebkitBackdropFilter: "blur(100px)",
                }}
              >
                Activate the Force
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
