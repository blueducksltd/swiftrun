"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { BiCaretDown } from "react-icons/bi";
import { BsArrowRight } from "react-icons/bs";
import { FiX } from "react-icons/fi";
import Modal from "../old/modal";
import { useDownloadApp } from "@/stores/DownloadAppProvider";
import { STORE_LINKS } from "@/app/util/data";
import QrCodeComp from "../QrCodeComp";
import {
  HollySprigIcon,
  NavbarFairyLights,
  SantaHatIcon,
  SnowflakeIcon,
} from "./ChristmasDecorations";

function getOS(): "android" | "ios" | "mac" | "windows" | "linux" | "" {
  const ua = navigator.userAgent;
  const isIpad = /Mac OS X/.test(ua) && navigator.maxTouchPoints > 1;
  if (/iPhone|iPad|iPod/.test(ua) || isIpad) return "ios";
  if (/Android/.test(ua)) return "android";
  if (/Mac OS X/.test(ua)) return "mac";
  if (/Windows/.test(ua)) return "windows";
  if (/Linux/.test(ua)) return "linux";
  return "";
}

export default function ChristmasNavbar() {
  const links: { href: string; label: string }[] = [
    { href: "/about", label: "Download app" },
    { href: "/courier", label: "Courier" },
    { href: "/business", label: "Business" },
    { href: "/contact-us", label: "Support" },
    { href: "/news", label: "News/blog" },
    { href: "/about", label: "About us" },
  ];

  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const { state, setState } = useDownloadApp();
  const showDropdown = openPathname === pathname;

  return (
    <nav className="py-4 px-4 md:px-30 text-black fixed w-full z-50">
      <div className="relative flex justify-between items-center rounded-full bg-white/55 backdrop-blur-md border border-[#E11D48]/15 ring-1 ring-amber-300/35 shadow-[0_8px_32px_rgba(190,18,60,0.08)]">
        {/* Draped Fairy Lights along bottom of navbar pill */}
        <NavbarFairyLights />

        {/* Festive Logo Pill with Santa Hat */}
        <Link
          href="/"
          className="relative flex items-center gap-3 px-6 py-4 md:px-5 md:py-3 text-sm font-medium bg-white rounded-full active:scale-[0.98] transition-all duration-300 cursor-pointer shadow-[0px_5px_30px_rgba(0,0,0,.06)] border border-amber-200/70"
        >
          <SantaHatIcon className="w-8 h-7 absolute -top-3.5 -left-2 -rotate-12 pointer-events-none drop-shadow-sm" />
          <Image src="/footerLogo.svg" alt="SwiftRun Logo" width={100} height={50} />
        </Link>

        {/* Center Festive Holiday Pill (Desktop) */}
        <div className="hidden lg:flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FFF1F2]/90 via-white/90 to-[#ECFDF5]/90 border border-[#E11D48]/15 shadow-xs">
          <SnowflakeIcon className="w-3.5 h-3.5 text-[#066AC0] christmas-twinkle" />
          <span className="text-xs font-semibold tracking-wide bg-gradient-to-r from-[#BE123C] via-[#B45309] to-[#0F8A5F] bg-clip-text text-transparent">
            Season&apos;s Greetings &bull; Swift Holiday Deliveries
          </span>
          <HollySprigIcon className="w-5 h-4 -mr-0.5" />
        </div>

        {/* Download Trigger & Dropdown */}
        <div className="relative inline-block">
          <button
            onClick={() => setOpenPathname(showDropdown ? null : pathname)}
            className="relative flex items-center gap-3 px-6 py-4 md:px-5 md:py-3 text-sm font-medium bg-white rounded-full active:scale-[0.98] transition-all duration-300 cursor-pointer outline-none shadow-[0px_5px_30px_rgba(190,18,60,0.10)] border border-[#E11D48]/25 hover:border-[#E11D48]/50"
          >
            <HollySprigIcon className="w-6 h-5 absolute -top-2.5 -right-1 rotate-12 pointer-events-none drop-shadow-xs" />
            <Image src="/icon.svg" alt="SwiftRun" width={15} height={20} />
            <span className="font-semibold text-gray-900">Download</span>
            <BiCaretDown
              size={14}
              className={`text-[#BE123C] transition-transform duration-300 ${
                showDropdown ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown */}
          <div
            className={`absolute top-full left-1/2 -translate-x-1/2 mt-4 w-44 origin-top transition-all duration-300 ${
              showDropdown
                ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
            }`}
          >
            <div className="flex flex-col gap-2">
              {links.map((link, index) => (
                <div
                  key={index}
                  onClick={() => {
                    if (!link.label.toLowerCase().includes("download app")) {
                      router.push(link.href);
                    } else {
                      if (getOS() === "android") {
                        window.location.href = STORE_LINKS["user"].android;
                      } else if (getOS() === "ios") {
                        window.location.href = STORE_LINKS["user"].ios;
                      } else {
                        setState((prev) => ({ ...prev, show: true }));
                      }
                    }
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="group flex items-center justify-between gap-4 p-3 px-4 text-sm text-gray-800 bg-white/95 backdrop-blur-sm rounded-full border border-rose-100 hover:border-[#E11D48]/35 hover:text-[#BE123C] transition-all duration-200 shadow-[0_6px_24px_rgba(190,18,60,0.08)] cursor-pointer"
                >
                  <span>{link.label}</span>
                  <div className="relative w-4 h-4 overflow-hidden">
                    <BsArrowRight
                      className={`absolute inset-0 text-[#BE123C] transition-transform duration-300 ${
                        hoveredIndex === index ? "translate-x-0" : "-translate-x-full"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Download QR Modal (identical functionality to default Navbar) */}
      <Modal isOpen={state.show} useDefaultWidth>
        <section className="flex flex-col gap-4 py-2">
          <section className="flex flex-col justify-between items-center">
            <div className="relative w-full flex justify-between items-center">
              <Image
                src="/modal_logo.svg"
                height={20}
                width={150}
                alt="Swiftrun Logo"
              />
              <span
                className="absolute right-2 bg-[#F82525] text-white outline-5 outline-[#F825250D] flex justify-center items-center text-sm rounded-full cursor-pointer p-1"
                onClick={() => setState((prev) => ({ ...prev, show: false }))}
              >
                <FiX size={14} />
              </span>
            </div>
            <hr className="w-full text-gray-300 my-4" />
          </section>
          <p className="text-center font-bold text-lg">
            Point your Phone camera at the QR code to download
          </p>

          <section className="flex flex-col justify-center items-center">
            <QrCodeComp imageSize={150} downloadType={state.type} />
          </section>

          <div className="flex flex-col items-center">
            <p className="text-center leading-5 text-xs font-medium">
              Use your phone or browser camera to scan the QR code and download
              the SwiftRun {state.type == "user" ? "User's App" : "Driver's App"}.
            </p>
            <p className="text-xs mt-2">
              Having problems scanning?{" "}
              <button
                onClick={() => {
                  setState((prev) => ({ ...prev, show: false }));
                  router.replace(`/download-the-app/${state.type}`);
                }}
                className="text-[#066AC0] underline cursor-pointer"
              >
                Download from here
              </button>
            </p>
          </div>

          <div className="bg-[#066AC0] flex justify-between items-center w-full p-2 rounded-full space-x-3 text-sm">
            <button
              onClick={() => setState((prev) => ({ ...prev, type: "user" }))}
              className={`${
                state.type === "user"
                  ? "bg-cloudmist text-[#066AC0]"
                  : "text-cloudmist"
              } px-8 py-2.5 rounded-full cursor-pointer`}
            >
              Customer
            </button>
            <button
              onClick={() => setState((prev) => ({ ...prev, type: "rider" }))}
              className={`${
                state.type === "rider"
                  ? "bg-cloudmist text-[#066AC0]"
                  : "text-cloudmist"
              } px-8 py-2.5 rounded-full cursor-pointer`}
            >
              Driver&apos;s App
            </button>
          </div>
        </section>
      </Modal>
    </nav>
  );
}
