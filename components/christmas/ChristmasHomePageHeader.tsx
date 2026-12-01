"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SwiperSlide, Swiper, SwiperRef } from "swiper/react";
import Link from "next/link";
import {
  HangingOrnament,
  HeroSnowfall,
  HollySprigIcon,
  SnowflakeIcon,
} from "./ChristmasDecorations";

export default function ChristmasHomePageHeader() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const swiperInstance1 = useRef<SwiperRef>(null);
  const swiperInstance2 = useRef<SwiperRef>(null);

  const slides: {
    text: string;
    image: string;
    color: {
      text: string;
      background: string;
      modal: {
        background: string;
        border: string;
      };
    };
    size: number;
  }[] = [
    {
      text: "Order Food",
      image: "/hero_order_food.png",
      color: {
        text: "text-[#0F8A5F]",
        background: "from-[#D1FAE5]/85",
        modal: {
          background: "bg-[#0F8A5F24]",
          border: "border-[#0F8A5F33]",
        },
      },
      size: 200,
    },
    {
      text: "Do Laundry",
      image: "/hero_do_laundry.png",
      color: {
        text: "text-[#D92D42]",
        background: "from-[#FFE4E6]/90",
        modal: {
          background: "bg-[#E11D4824]",
          border: "border-[#E11D4833]",
        },
      },
      size: 200,
    },
    {
      text: "Track Orders",
      image: "/hero_track_orders.png",
      color: {
        text: "text-[#066AC0]",
        background: "from-[#DBEAFE]/90",
        modal: {
          background: "bg-[#066AC024]",
          border: "border-[#066AC033]",
        },
      },
      size: 200,
    },
    {
      text: "Send Parcels",
      image: "/hero_send_parcels.png",
      color: {
        text: "text-[#E11D48]",
        background: "from-[#FFE4EB]/90",
        modal: {
          background: "bg-[#FB71852E]",
          border: "border-[#FB718540]",
        },
      },
      size: 200,
    },
    {
      text: "Do Shopping",
      image: "/hero_do_shopping.png",
      color: {
        text: "text-[#D99B00]",
        background: "from-[#FEF3C7]/90",
        modal: {
          background: "bg-[#F59E0B29]",
          border: "border-[#F59E0B40]",
        },
      },
      size: 230,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      swiperInstance1.current?.swiper.slidePrev();
      swiperInstance2.current?.swiper.slidePrev();
      const idx = swiperInstance1.current?.swiper?.realIndex;
      if (typeof idx === "number") {
        setCurrentSlide(idx);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const activeSlide = slides[currentSlide] ?? slides[0];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#FFFBF5] via-[#F7FCFA] to-[#EDF6FF]">
      {/* Soft Festive Ambient Glows */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#FFE4E6]/55 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full bg-[#D1FAE5]/55 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[520px] h-[280px] rounded-full bg-[#FEF3C7]/40 blur-3xl"
        aria-hidden="true"
      />

      {/* Gentle Falling Snowflakes */}
      <HeroSnowfall />

      {/* Hanging Christmas Ornaments (Desktop framing) */}
      <div
        className="pointer-events-none hidden lg:flex items-start gap-6 absolute top-16 left-8 xl:left-16 z-20"
        aria-hidden="true"
      >
        <HangingOrnament color="red" stringHeight={58} size={42} delay="0s" />
        <HangingOrnament color="gold" stringHeight={92} size={32} delay="1.2s" />
      </div>
      <div
        className="pointer-events-none hidden lg:flex items-start gap-6 absolute top-16 right-8 xl:right-16 z-20"
        aria-hidden="true"
      >
        <HangingOrnament color="green" stringHeight={86} size={34} delay="0.6s" />
        <HangingOrnament color="red" stringHeight={52} size={44} delay="1.8s" />
      </div>

      <div className="py-28 md:py-16 min-h-screen relative font-heading flex flex-col justify-center">
        <div className="flex items-center justify-center gap-6 md:gap-10 px-4 md:px-10 lg:px-20 xl:px-40">
          {/* Main Hero Card with Festive Trim */}
          <div className="rounded-[30px] md:rounded-[50px] lg:rounded-[70px] p-6 md:p-8 lg:p-10 relative grid grid-cols-1 lg:grid-cols-3 bg-white/95 backdrop-blur-sm border border-[#E11D48]/15 ring-1 ring-amber-200/50 shadow-[0_24px_80px_rgba(190,18,60,0.08)] w-full z-10 gap-4 md:gap-0">
            {/* Festive Holly Accent on Card Corner */}
            <HollySprigIcon className="w-12 h-9 absolute -top-4 right-8 md:right-14 rotate-6 pointer-events-none drop-shadow-sm" />

            {/* Left: Text */}
            <div className="lg:col-span-2 flex flex-col justify-center items-center md:items-start relative z-10 md:text-left text-center order-1 lg:order-1 overflow-hidden">
              {/* Holiday Greeting Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-3 rounded-full bg-gradient-to-r from-[#FFF1F2] via-[#FEF9C3]/65 to-[#ECFDF5] border border-[#E11D48]/20 shadow-xs">
                <SnowflakeIcon className="w-3.5 h-3.5 text-[#066AC0] christmas-twinkle" />
                <span className="font-primary text-xs md:text-sm font-semibold tracking-wide bg-gradient-to-r from-[#BE123C] via-[#B45309] to-[#0F8A5F] bg-clip-text text-transparent">
                  Merry Christmas from SwiftRun
                </span>
              </div>

              <div className="w-full">
                <Swiper
                  direction={"vertical"}
                  allowTouchMove={false}
                  speed={1000}
                  loop={true}
                  slidesPerView={1}
                  className="w-full h-14 md:h-26 flex items-center"
                  ref={swiperInstance1}
                >
                  {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                      <p
                        className={`text-[45px] text-nowrap md:text-4xl relative z-20 lg:text-[85px] font-bold md:leading-tight ${slide.color.text}`}
                      >
                        {slide.text}
                      </p>
                    </SwiperSlide>
                  ))}
                </Swiper>

                <div className="relative">
                  <p className="text-3xl md:text-4xl lg:text-[50px] font-bold md:font-semibold md:leading-tight text-gray-900">
                    With Swiftrun Logistics
                  </p>
                </div>
              </div>

              <p className="text-sm md:text-sm font-primary text-gray-700 md:mt-2 max-w-md hidden md:block">
                Don&apos;t worry about your location this season. Be assured your
                gifts &amp; orders will get to your destination.
              </p>
            </div>

            {/* Right: Ornament / Snow-Globe Image Showcase */}
            <div className="flex justify-center lg:justify-end order-2 lg:order-2 mb-6 lg:mb-0">
              <div className="relative lg:translate-x-[-14%] flex items-center justify-center">
                {/* Gold Ornament Cap on Top of Circle */}
                <div
                  className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 flex flex-col items-center z-20"
                  aria-hidden="true"
                >
                  <div className="w-4 h-4 rounded-full border-[2.5px] border-amber-500 -mb-1" />
                  <div className="w-11 h-4 rounded-t-md bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-500 shadow-xs border border-amber-600/30" />
                </div>

                {/* Twinkling Sparkles Around Ornament */}
                <SnowflakeIcon className="w-5 h-5 text-amber-400 absolute -top-2 -left-2 z-20 christmas-twinkle pointer-events-none" />
                <SnowflakeIcon
                  className="w-4 h-4 text-[#E11D48]/70 absolute bottom-4 -right-3 z-20 christmas-twinkle pointer-events-none"
                />

                <div
                  className={`w-[300px] h-[300px] md:w-[300px] md:h-[300px] lg:w-[300px] lg:h-[300px] rounded-full ${activeSlide.color.modal.background} border-2 ${activeSlide.color.modal.border} ring-4 ring-white/80 shadow-[inset_0_0_32px_rgba(255,255,255,0.75)] relative overflow-hidden flex items-center justify-center shrink-0 aspect-square`}
                  style={{ transitionDuration: "1s" }}
                >
                  <Swiper
                    direction={"vertical"}
                    ref={swiperInstance2}
                    speed={1000}
                    loop={true}
                    slidesPerView={1}
                    allowTouchMove={false}
                    className="w-full h-full"
                  >
                    {slides.map((slide, index) => (
                      <SwiperSlide
                        key={index}
                        className="flex! items-center justify-center"
                      >
                        <div className="relative w-full h-full justify-center items-center flex">
                          <Image
                            src={slide.image}
                            alt="slide"
                            width={slide.size}
                            height={slide.size}
                            className="object-cover"
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            </div>

            <p className="text-sm md:text-sm font-primary text-gray-700 mt-2 max-w-md md:hidden order-3 text-center block">
              Don&apos;t worry about your location this season. Be assured your
              gifts &amp; orders will get to your destination.
            </p>
          </div>
        </div>

        {/* Bottom Cards */}
        <div className="w-full py-6 md:py-10 px-4 md:px-10 lg:px-20 text-black relative z-20 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <Link href={"/customer"}>
            <div className="p-3.5 flex items-center justify-between bg-white/95 backdrop-blur-sm rounded-2xl border-2 border-white hover:border-[#0F8A5F]/35 hover:-translate-y-0.5 transition-all duration-300 shadow-[0px_8px_24px_rgba(0,0,0,0.06)]">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#0F8A5F]" />
                <h1 className="text-sm md:text-base font-semibold">Customers</h1>
              </div>
              <Image alt="" src="/swiftrun_blue.png" width={35} height={35} />
            </div>
          </Link>

          <Link href={"/courier"}>
            <div className="p-3.5 flex items-center justify-between bg-white/95 backdrop-blur-sm rounded-2xl border-2 border-white hover:border-[#E11D48]/35 hover:-translate-y-0.5 transition-all duration-300 shadow-[0px_8px_24px_rgba(0,0,0,0.06)]">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#E11D48]" />
                <h1 className="text-sm md:text-base font-semibold">Couriers</h1>
              </div>
              <Image alt="" src="/swiftrun_blaq.png" width={35} height={35} />
            </div>
          </Link>

          <Link href={"/business"}>
            <div className="p-3.5 flex items-center justify-between bg-white/95 backdrop-blur-sm rounded-2xl border-2 border-white hover:border-[#F59E0B]/45 hover:-translate-y-0.5 transition-all duration-300 shadow-[0px_8px_24px_rgba(0,0,0,0.06)]">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                <h1 className="text-sm md:text-base font-semibold">Business</h1>
              </div>
              <Image
                alt=""
                src="/swiftrun_busines.png"
                width={35}
                height={35}
                className="border-[0.5px] border-[#066AC0] rounded-lg"
              />
            </div>
          </Link>
        </div>

        {/* Dynamic Background Gradient matching active slide */}
        <div
          className={`absolute hidden md:block inset-0 bg-linear-to-t ${activeSlide.color.background} to-55% to-transparent flex items-end pointer-events-none`}
          style={{ transitionDuration: "5s" }}
        />

        {/* Soft Snow-Drift Wave into the Features Section (#DDEEFF) */}
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-10 md:h-14 z-10"
          aria-hidden="true"
        >
          <path
            d="M0 36 C 240 72, 480 6, 720 34 C 960 62, 1200 12, 1440 36 L 1440 72 L 0 72 Z"
            fill="#DDEEFF"
            fillOpacity="0.55"
          />
          <path
            d="M0 50 C 320 18, 640 72, 980 38 C 1180 18, 1340 44, 1440 48 L 1440 72 L 0 72 Z"
            fill="#DDEEFF"
          />
        </svg>
      </div>
    </div>
  );
}
