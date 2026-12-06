
"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1220]">
      <div className="flex flex-col items-center">

        {/* Logo */}
        <div className="flex h-16 w-16 items-center justify-center rounded bg-blue-600 text-3xl font-bold text-white">
          M
        </div>

        <h2 className="mt-5 text-xl font-bold tracking-tight text-white">
          My<span className="text-blue-500">Agency.</span>
        </h2>

        {/* Loading Bar */}
        <div className="mt-8 h-1 w-40 overflow-hidden rounded bg-white/10">
          <div className="h-full w-full origin-left animate-[loading_0.7s_ease-in-out_forwards] bg-blue-500" />
        </div>

        <p className="mt-3 text-xs tracking-[0.2em] text-gray-500">
          LOADING EXPERIENCE
        </p>

      </div>

      <style jsx>{`
        @keyframes loading {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
      `}</style>
    </div>
  );
}
