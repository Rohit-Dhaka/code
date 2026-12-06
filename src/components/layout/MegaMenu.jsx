"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MousePointer2,
  Sparkles,
  X,
} from "lucide-react";

import { megaMenus } from "../../data/megaMenuData";

/* =========================================
   SMALL HELPERS
========================================= */

function Badge({ children }) {
  return (
    <span className="rounded-md bg-violet-500/20 px-2 py-0.5 text-[11px] font-medium leading-4 text-violet-300">
      {children}
    </span>
  );
}

/* Glowing icon tile used in the featured card (desktop) */
function FeaturedVisual({ icon: Icon, accent }) {
  const sizes = [168, 132, 100];
  const border = ["26", "40", "5c"];
  const fill = ["0d", "16", "24"];
  const rotate = [8, -5, 0];

  return (
    <div className="relative my-5 flex h-48 items-center justify-center">
      {sizes.map((size, i) => (
        <span
          key={size}
          className="absolute rounded-[2rem] border"
          style={{
            width: size,
            height: size,
            borderColor: `${accent}${border[i]}`,
            background: `${accent}${fill[i]}`,
            transform: `rotate(${rotate[i]}deg)`,
          }}
        />
      ))}

      <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-[#3b3b45] to-[#16161b] shadow-2xl">
        <Icon size={34} strokeWidth={1.5} className="text-white" />
        <Sparkles
          size={14}
          className="absolute bottom-3 right-3 text-white/60"
        />
      </div>

      <MousePointer2
        size={30}
        className="absolute bottom-6 right-[26%] fill-white text-white drop-shadow-lg"
      />
    </div>
  );
}

/* =========================================
   DESKTOP MEGA MENU
   [ category list ] | [ items ] | [ featured card ]
========================================= */

function DesktopMegaMenu({ type, onClose }) {
  const menu = megaMenus[type];
  const [activeId, setActiveId] = useState(menu.categories[0].id);

  const current =
    menu.categories.find((category) => category.id === activeId) ||
    menu.categories[0];

  const featured = current.featured;

  return (
    <div className="mx-auto grid min-h-[430px] max-w-[1400px] grid-cols-[230px_minmax(0,1fr)_290px] gap-6 px-6 py-8 text-white xl:grid-cols-[290px_minmax(0,1fr)_350px] xl:gap-10 xl:px-8">

      {/* ---------- Left: categories ---------- */}
      <div className="flex flex-col border-r border-white/10 pr-6 xl:pr-8">
        <div className="space-y-1.5" role="tablist">
          {menu.categories.map((category) => {
            const Icon = category.icon;
            const active = category.id === current.id;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onMouseEnter={() => setActiveId(category.id)}
                onFocus={() => setActiveId(category.id)}
                onClick={() => setActiveId(category.id)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-[15px] font-medium transition-colors ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={18} className="shrink-0" />
                {category.title}
              </button>
            );
          })}
        </div>

        <Link
          href={menu.allLink}
          onClick={onClose}
          className="mt-auto inline-flex items-center gap-2 px-4 pt-6 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
        >
          {menu.allLabel}
          <ArrowUpRight size={16} />
        </Link>
      </div>

      {/* ---------- Middle: items ---------- */}
      <div key={current.id}>
        {current.sections.map((section, index) => (
          <div
            key={index}
            className={index > 0 ? "mt-8 border-t border-white/10 pt-7" : ""}
          >
            {section.title && (
              <p className="mb-5 text-xs font-semibold uppercase tracking-wide text-white/45">
                {section.title}
              </p>
            )}

            <div className="grid grid-cols-2 gap-x-8 gap-y-6 xl:gap-x-12">
              {section.items.map((item) => (
                <Link
                  key={item.title}
                  href={item.link}
                  onClick={onClose}
                  className="group block"
                >
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-[15px] font-semibold text-white transition-colors group-hover:text-blue-400">
                      {item.title}
                    </span>
                    {item.badge && <Badge>{item.badge}</Badge>}
                  </span>

                  <span className="mt-1.5 block text-[15px] leading-6 text-white/50">
                    {item.description}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ---------- Right: featured card ---------- */}
      <div className="flex flex-col rounded-2xl bg-[#151515] p-6">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wide text-white">
            {featured.label}
          </p>

          <Link
            href={featured.link}
            onClick={onClose}
            aria-label={featured.button}
            className="text-white/80 transition-colors hover:text-white"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <FeaturedVisual icon={current.icon} accent={current.accent} />

        <h3 className="text-xl font-semibold leading-snug text-white">
          {featured.title}
        </h3>

        <p className="mt-2 text-[15px] leading-6 text-white/60">
          {featured.description}
        </p>

        <Link
          href={featured.link}
          onClick={onClose}
          className="mt-auto flex items-center justify-center rounded-xl bg-white py-3.5 text-sm font-semibold text-black transition-colors hover:bg-blue-50"
        >
          {featured.button}
        </Link>
      </div>
    </div>
  );
}

/* =========================================
   MOBILE: DROPDOWN LIST (inside the sidebar)
   Shown under "Services" / "Solutions".
   Clicking a category opens its own full page.
========================================= */

export function MobileCategoryList({ type, onSelect, onClose }) {
  const menu = megaMenus[type];
  if (!menu) return null;

  return (
    <div className="mb-3 ml-3 border-l border-white/10 pb-1 pl-3 pt-1">
      {menu.categories.map((item) => {
        const Icon = item.icon;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-left text-[15px] text-white/80 transition-colors hover:bg-white/5 hover:text-white"
          >
            <Icon size={18} className="shrink-0 text-white/60" />
            <span className="flex-1">{item.title}</span>
            <ChevronRight size={16} className="text-white/40" />
          </button>
        );
      })}

      <Link
        href={menu.allLink}
        onClick={onClose}
        className="flex items-center gap-2 px-3 py-3 text-sm font-semibold text-blue-400"
      >
        {menu.allLabel}
        <ArrowUpRight size={16} />
      </Link>
    </div>
  );
}

/* =========================================
   MOBILE: FULL PAGE FOR ONE CATEGORY
   Slides in from the right over the sidebar.
========================================= */

export function MobileCategoryPanel({ type, categoryId, onBack, onClose }) {
  const menu = megaMenus[type];
  const category = menu?.categories.find((item) => item.id === categoryId);

  if (!category) return null;

  const Icon = category.icon;

  return (
    <div className="flex h-full flex-col">
      {/* Top bar */}
      <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-5">
        <button
          type="button"
          onClick={onBack}
          className="flex cursor-pointer items-center gap-3 text-xs font-semibold uppercase tracking-widest text-white/70 transition-colors hover:text-white"
        >
          <ChevronLeft size={18} />
          {menu.title}
        </button>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded border border-white/15 text-white"
        >
          <X size={20} />
        </button>
      </div>

      {/* Scrollable page */}
      <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-10 pt-6">

        {/* Hero */}
        <div
          className="relative overflow-hidden rounded-2xl border border-white/10 p-5"
          style={{
            background: `linear-gradient(135deg, ${category.accent}40, #151515 70%)`,
          }}
        >
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl"
            style={{ background: `${category.accent}55` }}
          />

          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-[#3b3b45] to-[#16161b] shadow-xl">
            <Icon size={26} strokeWidth={1.5} className="text-white" />
          </div>

          <h2 className="relative mt-5 text-2xl font-semibold leading-tight text-white">
            {category.title}
          </h2>

          <p className="relative mt-2 text-[15px] leading-6 text-white/65">
            {category.featured.description}
          </p>
        </div>

        {/* Items */}
        <div className="mt-6">
          {category.sections.map((section, index) => (
            <div
              key={index}
              className={index > 0 ? "mt-5 border-t border-white/10 pt-5" : ""}
            >
              {section.title && (
                <p className="mb-2 px-4 text-xs font-semibold uppercase tracking-widest text-white/40">
                  {section.title}
                </p>
              )}

              <div className="space-y-1">
                {section.items.map((item) => (
                  <Link
                    key={item.title}
                    href={item.link}
                    onClick={onClose}
                    className="block rounded-2xl px-4 py-3.5 transition-colors hover:bg-white/5 active:bg-white/10"
                  >
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-semibold text-white">
                        {item.title}
                      </span>
                      {item.badge && <Badge>{item.badge}</Badge>}
                    </span>

                    <span className="mt-1 block text-[15px] leading-6 text-white/50">
                      {item.description}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link
          href={category.featured.link}
          onClick={onClose}
          className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-white py-4 text-sm font-semibold text-black transition-colors hover:bg-blue-50"
        >
          {category.featured.button}
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
}

/* =========================================
   EXPORTED MEGA MENU (desktop)
========================================= */

export default function MegaMenu({ type, onClose }) {
  if (!megaMenus[type]) return null;

  return <DesktopMegaMenu type={type} onClose={onClose} />;
}