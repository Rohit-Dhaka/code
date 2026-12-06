import React from 'react'

const HeroSection = () => {
  return (
    <div>HeroSection</div>
  )
}

export default HeroSection

// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { ArrowUpRight, Play } from "lucide-react";

// const words = ["Digital Experiences", "Modern Websites", "Powerful Solutions"];

// /* Small reusable piece used inside the fallback mockups */
// const Line = ({ className = "" }) => (
//   <span className={`block h-1.5 rounded-full sm:h-2 ${className}`} />
// );

// /* Card image (live) with a CSS mockup underneath as fallback.
//    If the image fails to load, it hides itself and the mockup shows. */
// function CardImage({ src, alt }) {
//   const [failed, setFailed] = useState(false);
//   if (failed) return null;
//   return (
//     // eslint-disable-next-line @next/next/no-img-element
//     <img
//       src={src}
//       alt={alt}
//       loading="lazy"
//       draggable={false}
//       onError={() => setFailed(true)}
//       className="absolute inset-0 h-full w-full object-cover"
//     />
//   );
// }

// const cards = [
//   {
//     id: "code",
//     label: "Web Development",
//     image: "https://picsum.photos/seed/webdev-code/400/540",
//     bg: "bg-[#0B1220]",
//     wrapper: "hidden md:block w-32 lg:w-40 -rotate-[8deg] translate-y-8 z-10",
//     body: (
//       <div className="flex h-full flex-col p-3 sm:p-4">
//         <div className="mb-3 flex gap-1">
//           <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
//           <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
//           <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
//         </div>
//         <div className="space-y-2">
//           <Line className="w-1/2 bg-purple-400" />
//           <Line className="ml-3 w-3/4 bg-blue-300" />
//           <Line className="ml-3 w-2/3 bg-green-300" />
//           <Line className="ml-3 w-4/5 bg-gray-500" />
//           <Line className="w-1/3 bg-purple-400" />
//           <Line className="mt-4 w-3/5 bg-blue-300" />
//         </div>
//       </div>
//     ),
//   },
//   {
//     id: "store",
//     label: "E-commerce",
//     image: "https://picsum.photos/seed/ecommerce-shop/400/540",
//     bg: "bg-yellow-400",
//     wrapper:
//       "w-28 sm:w-36 lg:w-44 -rotate-[5deg] translate-y-3 -ml-8 md:-ml-6 z-20",
//     body: (
//       <div className="flex h-full flex-col p-3 sm:p-4">
//         <p className="text-[10px] font-black uppercase tracking-wider text-gray-900 sm:text-xs">
//           Shop
//         </p>
//         <div className="mt-2 flex flex-1 items-center justify-center rounded-lg bg-white/80">
//           <div className="h-12 w-10 rounded-md bg-red-500 shadow-md sm:h-16 sm:w-14" />
//         </div>
//         <div className="mt-3 space-y-1.5">
//           <Line className="w-3/4 bg-gray-900/80" />
//           <Line className="w-1/2 bg-gray-900/40" />
//         </div>
//       </div>
//     ),
//   },
//   {
//     id: "landing",
//     label: "Landing Pages",
//     image: "https://picsum.photos/seed/landing-design/400/540",
//     bg: "bg-gradient-to-br from-pink-300 via-orange-200 to-amber-200",
//     wrapper: "w-28 sm:w-36 lg:w-44 -rotate-[2deg] -ml-8 md:-ml-6 z-30",
//     body: (
//       <div className="flex h-full flex-col items-center justify-center gap-3 p-3 text-center sm:p-4">
//         <div className="h-14 w-14 rounded-full bg-white/70 sm:h-20 sm:w-20" />
//         <Line className="w-2/3 bg-gray-900/60" />
//         <Line className="w-1/2 bg-gray-900/30" />
//       </div>
//     ),
//   },
//   {
//     id: "featured",
//     label: "Web Apps",
//     image: "https://picsum.photos/seed/webapp-dashboard/400/540",
//     bg: "bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600",
//     wrapper:
//       "w-32 sm:w-44 lg:w-56 rotate-[2deg] -translate-y-2 -ml-10 md:-ml-8 z-40",
//     body: (
//       <div className="flex h-full flex-col justify-between p-4 sm:p-5">
//         <div>
//           <p className="text-[9px] font-semibold uppercase tracking-widest text-white/70 sm:text-[11px]">
//             Web App
//           </p>
//           <p className="mt-1 text-2xl font-black leading-none text-white sm:text-4xl lg:text-5xl">
//             66%
//           </p>
//           <p className="mt-1 text-[9px] text-white/80 sm:text-xs">
//             Faster load time
//           </p>
//         </div>
//         <div className="flex items-end gap-1.5">
//           {[40, 65, 50, 85, 100].map((h, i) => (
//             <span
//               key={i}
//               style={{ height: `${h * 0.5}px` }}
//               className="w-full rounded-t bg-white/80"
//             />
//           ))}
//         </div>
//       </div>
//     ),
//   },
//   {
//     id: "dashboard",
//     label: "Dashboards",
//     image: "https://picsum.photos/seed/analytics-ui/400/540",
//     bg: "bg-red-500",
//     wrapper:
//       "w-28 sm:w-36 lg:w-44 rotate-[5deg] translate-y-3 -ml-10 md:-ml-8 z-30",
//     body: (
//       <div className="flex h-full flex-col p-3 sm:p-4">
//         <p className="text-[10px] font-black uppercase tracking-wider text-white sm:text-xs">
//           Dashboard
//         </p>
//         <div className="mt-3 grid flex-1 grid-cols-2 gap-1.5">
//           <span className="rounded-md bg-white/90" />
//           <span className="rounded-md bg-white/50" />
//           <span className="col-span-2 rounded-md bg-white/70" />
//         </div>
//       </div>
//     ),
//   },
//   {
//     id: "mobile",
//     label: "Mobile Apps",
//     image: "https://picsum.photos/seed/mobile-app-ui/400/540",
//     bg: "bg-emerald-700",
//     wrapper:
//       "hidden md:block w-32 lg:w-40 rotate-[8deg] translate-y-8 -ml-6 z-20",
//     body: (
//       <div className="flex h-full flex-col items-center justify-center gap-3 p-3 sm:p-4">
//         <div className="flex h-24 w-14 flex-col items-center rounded-xl border-2 border-white/80 p-1.5 sm:h-32 sm:w-20">
//           <span className="mb-2 h-1 w-6 rounded-full bg-white/70" />
//           <span className="mb-1.5 h-7 w-full rounded bg-white/90 sm:h-10" />
//           <span className="mb-1 h-1.5 w-full rounded bg-white/50" />
//           <span className="h-1.5 w-2/3 self-start rounded bg-white/50" />
//         </div>
//       </div>
//     ),
//   },
// ];

// export default function HeroSection() {
//   const [activeWord, setActiveWord] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveWord((prev) => (prev + 1) % words.length);
//     }, 2500);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section className="relative flex min-h-[calc(100svh-7rem)] items-center justify-center overflow-hidden bg-gradient-to-b from-white via-[#F4F5F7] to-[#ECEEF2]">
//       {/* Soft background glow */}
//       <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-blue-200/30 blur-[120px] sm:h-[600px] sm:w-[600px]" />

//       <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-5 py-16 text-center sm:py-20 lg:px-8">
//         {/* Heading */}
//         <h1 className="max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight text-gray-950 sm:text-5xl lg:text-6xl xl:text-7xl">
//           We build{" "}
//           <span className="relative inline-block text-blue-600">
//             <span
//               key={activeWord}
//               className="inline-block animate-[heroFadeIn_0.5s_ease]"
//             >
//               {words[activeWord]}
//             </span>
//           </span>{" "}
//           that move your business forward.
//         </h1>

//         {/* Cards showcase */}
//         <div className="relative mt-14 w-full sm:mt-16 lg:mt-20">
//           {/* Chat bubbles */}
//           <div className="absolute left-[4%] top-0 z-50 -translate-y-1/2 sm:left-[14%] lg:left-[16%]">
//             <span className="inline-block rounded-xl rounded-bl-sm bg-blue-500 px-3 py-1.5 text-xs font-medium text-white shadow-lg shadow-blue-500/30 sm:px-4 sm:text-sm">
//               @webcraft
//             </span>
//           </div>
//           <div className="absolute right-[4%] top-2 z-50 -translate-y-1/2 sm:right-[14%] lg:right-[16%]">
//             <span className="inline-block rounded-xl rounded-br-sm bg-emerald-400 px-3 py-1.5 text-xs font-medium text-gray-900 shadow-lg shadow-emerald-400/30 sm:px-4 sm:text-sm">
//               @startup.io
//             </span>
//           </div>

//           {/* Fan of cards */}
//           <div className="relative flex items-center justify-center py-8">
//             {cards.map((card) => (
//               <div
//                 key={card.id}
//                 className={`relative aspect-[3/4] shrink-0 overflow-hidden rounded-xl shadow-2xl shadow-gray-900/20 ring-4 ring-white/80 transition-transform duration-300 hover:z-50 hover:scale-105 sm:rounded-2xl ${card.bg} ${card.wrapper}`}
//               >
//                 {/* Fallback mockup (visible only if image fails) */}
//                 {card.body}

//                 {/* Live image */}
//                 <CardImage src={card.image} alt={card.label} />

//                 {/* Label */}
//                 <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[8px] font-semibold text-gray-900 backdrop-blur sm:bottom-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
//                   {card.label}
//                 </span>
//               </div>
//             ))}

//             {/* Play button */}
//             <Link
//               href="/portfolio"
//               aria-label="Explore our work"
//               className="absolute left-1/2 top-1/2 z-50 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-xl backdrop-blur transition-transform hover:scale-110 sm:h-20 sm:w-20"
//             >
//               <Play className="ml-1 h-6 w-6 fill-gray-900 sm:h-8 sm:w-8" />
//             </Link>
//           </div>
//         </div>

//         {/* Description */}
//         <p className="mt-10 max-w-md text-xs leading-6 text-gray-600 sm:mt-12 sm:max-w-xl sm:text-sm sm:leading-7 lg:text-base">
//           We design and develop powerful digital experiences that help
//           businesses stand out, connect with customers, and grow with
//           confidence.
//         </p>

//         {/* Buttons */}
//         <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
//           <Link
//             href="/contact"
//             className="inline-flex items-center gap-2 rounded-full bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
//           >
//             Start Your Project
//             <ArrowUpRight size={16} />
//           </Link>
//           <Link
//             href="/portfolio"
//             className="text-sm font-semibold text-gray-700 transition-colors hover:text-blue-600"
//           >
//             Read more
//           </Link>
//         </div>
//       </div>

//       {/* Keyframes for the rotating word (kept in this file) */}
//       <style jsx global>{`
//         @keyframes heroFadeIn {
//           from {
//             opacity: 0;
//             transform: translateY(8px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//       `}</style>
//     </section>
//   );
// }