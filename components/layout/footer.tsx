"use client";

import { Twitter, Youtube, Facebook, Send, Instagram } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer
      className="relative px-4 pt-12 pb-8 sm:px-6"
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #000000 100%)",
        borderTop: "1px solid rgba(0, 150, 200, 0.15)",
      }}
    >
      {/* Top gradient line effect */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(0, 150, 200, 0.3) 50%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-[1370px]">
        {/* Top Row - Logo and Navigation */}
        <div className="flex flex-col gap-6 mb-10 sm:flex-row sm:justify-between sm:items-start sm:mb-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logos/Layer_1.png"
              alt="Pella Force"
              width={150}
              height={40}
              className="h-8 w-auto object-contain brightness-150"
            />
          </Link>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-4 text-sm text-zinc-400 sm:gap-8">
            <a href="#about" className="hover:text-white transition-colors">About.</a>
            <a href="#packages" className="hover:text-white transition-colors">Packages.</a>
            <a href="#blog" className="hover:text-white transition-colors">Blog.</a>
            <a href="#contact" className="hover:text-white transition-colors">Contacts.</a>
          </nav>
        </div>

        {/* Main Content Row */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Left Section - Description and Social */}
          <div className="space-y-6">
            <p
              className="text-zinc-400 text-sm leading-relaxed max-w-[300px]"
              style={{ fontFamily: "'Satoshi', sans-serif" }}
            >
              The first free end-to-end analytics service for the site,
              designed to work with enterprises of various levels and
              business segments.
            </p>

            <button className="text-white text-sm flex items-center gap-2 hover:opacity-80 transition-opacity">
              More about us
              <span className="w-2 h-2 rounded-full bg-white" />
            </button>

            {/* Social Icons - Vertical Grid */}
            <div className="pt-4 sm:pt-8 flex flex-wrap gap-3 max-w-[200px] sm:max-w-[120px]">
              <SocialButton icon={<Twitter size={16} />} />
              <SocialButton icon={<Youtube size={16} />} />
              <SocialButton icon={<Facebook size={16} />} />
              <SocialButton icon={<Send size={16} />} />
              <SocialButton icon={<Instagram size={16} />} />
            </div>
          </div>

          {/* Copyright Section - beside Location */}
          <div className="flex flex-col justify-end pb-2">
            <p className="text-zinc-500 text-xs">
              &copy; 2025 — Copyright
            </p>
            <p className="text-zinc-500 text-xs">
              All Rights reserved
            </p>
          </div>

          {/* Middle Section - Contact and Location */}
          <div className="space-y-6 lg:mt-14">
            <div>
              <h3
                className="text-white text-base font-medium mb-4"
                style={{ fontFamily: "'Satoshi', sans-serif" }}
              >
                Contact Us
              </h3>
              <div className="text-zinc-400 text-sm space-y-1">
                <p>+1 (999) 888-77-66</p>
                <p>hello@logoipsum.com</p>
              </div>
            </div>

            <div>
              <h3
                className="text-white text-base font-medium mb-4"
                style={{ fontFamily: "'Satoshi', sans-serif" }}
              >
                Location
              </h3>
              <div className="text-zinc-400 text-sm space-y-1">
                <p>483920, Dubai,</p>
                <p>blabla 22/2/5, Office 4</p>
              </div>
            </div>
          </div>

          {/* Right Section - Languages */}
          <div className="flex flex-col sm:items-end lg:items-end">
            <div>
              <p
                className="text-zinc-500 text-sm mb-4"
                style={{ fontFamily: "'Satoshi', sans-serif" }}
              >
                Languages
              </p>
              <div className="flex gap-4 text-sm text-zinc-400">
                <Lang active>En</Lang>
                <Lang>Es</Lang>
                <Lang>Fr</Lang>
                <Lang>De</Lang>
                <Lang>Ru</Lang>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* Social Button */
function SocialButton({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="w-9 h-9 rounded-full border border-zinc-700 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
      {icon}
    </button>
  );
}

/* Language Item */
function Lang({ children, active }: { children: string; active?: boolean }) {
  return (
    <button
      className={`hover:text-white transition-colors ${
        active ? "text-white" : ""
      }`}
    >
      {children}
    </button>
  );
}

export default Footer;
