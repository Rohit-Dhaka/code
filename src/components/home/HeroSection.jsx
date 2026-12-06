
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const Line = ({ className = "" }) => (
  <span className={`block h-1.5 rounded-full sm:h-2 ${className}`} />
);

const cards = [
  {
    id: "code",
    label: "Web Development",
    image: "https://picsum.photos/seed/webdev-code/900/600",
    hoverImage: "https://picsum.photos/seed/webdev-workspace/900/600",
    bg: "bg-[#18181B]",
   wrapper:
  "hidden sm:block w-48 sm:w-56 lg:w-72 rotate-[3deg] -translate-y-2 -ml-3 sm:-ml-5",
    body: (
      <div className="flex h-full flex-col p-3 sm:p-4">
        <div className="mb-3 flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
        </div>

        <div className="space-y-2">
          <Line className="w-1/2 bg-primary" />
          <Line className="ml-3 w-3/4 bg-secondary" />
          <Line className="ml-3 w-2/3 bg-green-400" />
          <Line className="ml-3 w-4/5 bg-zinc-500" />
          <Line className="w-1/3 bg-primary" />
          <Line className="mt-4 w-3/5 bg-secondary" />
        </div>
      </div>
    ),
  },
  {
    id: "store",
    label: "E-commerce",
    image: "https://picsum.photos/seed/ecommerce-shop/900/600",
    hoverImage: "https://picsum.photos/seed/ecommerce-store/900/600",
    bg: "bg-primary",
    wrapper:
      "w-[31vw] max-w-[145px] sm:w-52 sm:max-w-none lg:w-64 -rotate-[1.5deg] translate-y-1 -ml-3 sm:-ml-5",
    body: (
      <div className="flex h-full flex-col p-2 sm:p-4">
        <p className="text-[9px] font-black uppercase tracking-wider text-white sm:text-xs">
          Shop
        </p>

        <div className="mt-2 flex flex-1 items-center justify-center rounded-lg bg-white/90">
          <div className="h-8 w-7 rounded-md bg-secondary shadow-md sm:h-14 sm:w-12" />
        </div>

        <div className="mt-2 space-y-1 sm:mt-3 sm:space-y-1.5">
          <Line className="w-3/4 bg-white/80" />
          <Line className="w-1/2 bg-white/40" />
        </div>
      </div>
    ),
  },
  {
    id: "landing",
    label: "Landing Pages",
    image: "https://picsum.photos/seed/landing-design/900/600",
    hoverImage: "https://picsum.photos/seed/landing-page-ui/900/600",
    bg: "bg-secondary",
    wrapper:
      "w-[31vw] max-w-[145px] sm:w-52 sm:max-w-none lg:w-64 rotate-[1.5deg] -ml-3 sm:-ml-5",
    body: (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-2 text-center sm:p-4">
        <div className="h-8 w-8 rounded-full bg-white/80 sm:h-14 sm:w-14" />
        <Line className="w-2/3 bg-[#18181B]/60" />
        <Line className="w-1/2 bg-[#18181B]/30" />
      </div>
    ),
  },
  {
    id: "featured",
    label: "Web Applications",
    image: "https://picsum.photos/seed/webapp-dashboard/900/600",
    hoverImage: "https://picsum.photos/seed/webapp-analytics/900/600",
    bg: "bg-[#272033]",
    wrapper:
      "w-48 sm:w-56 lg:w-72 rotate-[3deg] -translate-y-2 -ml-3 sm:-ml-5",
    body: (
      <div className="flex h-full flex-col justify-between p-3 sm:p-5">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-widest text-white/70 sm:text-[11px]">
            Web App
          </p>

          <p className="mt-1 text-2xl font-black leading-none text-white sm:text-4xl">
            66%
          </p>

          <p className="mt-1 text-[9px] text-white/80 sm:text-xs">
            Faster load time
          </p>
        </div>

        <div className="flex items-end gap-1.5">
          {[40, 65, 50, 85, 100].map((height, index) => (
            <span
              key={index}
              style={{ height: `${height * 0.35}px` }}
              className="w-full rounded-t bg-secondary"
            />
          ))}
        </div>
      </div>
    ),
  },
];


function CardImage({ src, hoverSrc, alt }) {
  return (
    <>
      {/* Default Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover opacity-100 transition-all duration-700 ease-in-out group-hover:scale-110 group-hover:opacity-0"
      />

      {/* Hover Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={hoverSrc}
        alt=""
        loading="lazy"
        draggable={false}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-all duration-700 ease-in-out group-hover:scale-100 group-hover:opacity-100"
      />
    </>
  );
}


export default function HeroSection() {
  return (
    <section className="flex h-[calc(100svh-6rem)] min-h-0 w-full items-center justify-center overflow-hidden bg-background-primary-dark text-text-primary-dark">
      <div className="mx-auto flex h-full w-full flex-col items-center justify-center px-5 py-2 text-center sm:px-8 sm:py-3">

        {/* Main Heading */}
        <div className="max-w-4xl shrink-0">
          <h1 className="font-heading text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.5rem]">
            We Build Digital Experiences That Drive Growth.
          </h1>
        </div>

        {/* Project Cards */}
        <div className="relative mt-5 w-full shrink-0 sm:mt-6 lg:mt-7">

          {/* Floating Labels */}
          <div className="absolute left-[3%] top-0 z-20 -translate-y-1/2 sm:left-[15%] lg:left-[19%]">
            <span className="inline-block rounded-xl rounded-bl-sm border border-primary/30 bg-primary px-2.5 py-1 text-[9px] font-medium text-white shadow-lg sm:px-4 sm:py-1.5 sm:text-xs">
              @webcraft
            </span>
          </div>

          <div className="absolute right-[3%] top-2 z-20 -translate-y-1/2 sm:right-[15%] lg:right-[19%]">
            <span className="inline-block rounded-xl rounded-br-sm border border-secondary/30 bg-secondary px-2.5 py-1 text-[9px] font-medium text-[#18181B] shadow-lg sm:px-4 sm:py-1.5 sm:text-xs">
              @startup.io
            </span>
          </div>

          {/* Card Layout */}
          <div className="flex items-center justify-center overflow-visible py-2 sm:py-4">
            {cards.map((card) => (
              <div
                key={card.id}
                className={`group relative aspect-[1.2/1] shrink-0 cursor-pointer overflow-hidden rounded-lg shadow-xl shadow-black/20 ring-1 ring-border-primary-dark transition-colors duration-300 sm:aspect-video sm:rounded-2xl sm:shadow-2xl sm:ring-2 ${card.bg} ${card.wrapper}`}
              >
                {card.body}

                <CardImage
                  src={card.image}
                  hoverSrc={card.hoverImage}
                  alt={card.label}
                />

                <span className="absolute bottom-1.5 left-1.5 z-10 rounded-full border border-white/10 bg-[#09090B]/80 px-2 py-0.5 text-[7px] font-semibold text-white backdrop-blur-md sm:bottom-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
                  {card.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <p className="font-body mt-3 max-w-md shrink-0 text-xs leading-5 text-text-secondary-dark sm:mt-4 sm:max-w-xl sm:text-sm sm:leading-7 lg:text-base">
          We design and develop powerful digital experiences that help
          businesses stand out, connect with customers, and grow with
          confidence.
        </p>

        {/* CTA Buttons */}
        <div className="mt-4 flex shrink-0 flex-wrap items-center justify-center gap-5 sm:mt-5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-semibold text-white transition-colors duration-300 hover:bg-secondary hover:text-[#18181B] sm:px-6 sm:text-sm"
          >
            Start Your Project
            <ArrowUpRight size={16} />
          </Link>

          <Link
            href="/portfolio"
            className="rounded-full px-3 py-2 font-body text-xs font-semibold text-text-secondary-dark transition-colors duration-300 hover:text-secondary sm:text-sm"
          >
            Explore Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
