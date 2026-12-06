
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Bug,
  CalendarCheck,
  Cloud,
  Database,
  FileText,
  Gauge,
  Globe,
  HardDrive,
  Landmark,
  Laptop,
  Layers,
  LayoutDashboard,
  Mail,
  MousePointer2,
  PenTool,
  Palette,
  Plug,
  Rocket,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  Undo2,
  User,
  Users,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

import { megaMenus } from "../../data/megaMenuData";

/* MOBILE ITEM ICONS */

const itemIcons = {
  "User Research": Search,
  Wireframing: PenTool,
  "Website Design": Palette,
  "Design Systems": Layers,
  "Brand Identity": Sparkles,
  "App UI Design": Smartphone,

  "Business Websites": Building2,
  "Landing Pages": FileText,
  "Corporate Websites": Store,
  "E-commerce Stores": ShoppingCart,
  "Portfolio Websites": User,
  "SEO Ready Setup": TrendingUp,

  "Admin Dashboards": LayoutDashboard,
  "Custom Applications": Users,
  "CRM Systems": Database,
  "API Integrations": Plug,
  "SaaS Products": Rocket,
  "Workflow Automation": Workflow,

  "Domain Setup": Globe,
  "Cloud Deployment": Cloud,
  "SSL Security": ShieldCheck,
  "Email Setup": Mail,
  Backups: HardDrive,
  "CDN & Speed": Zap,

  "Website Maintenance": Wrench,
  "Bug Fixes": Bug,
  Performance: Gauge,
  "Security Updates": ShieldCheck,
  "Content Updates": FileText,
  "Monthly Support Plans": CalendarCheck,

  Startups: Rocket,
  "Small Business": Store,
  Enterprise: Landmark,
  Agencies: Briefcase,
  "Custom Solutions": Settings,

  "Web Applications": Laptop,

  "Launch Your Business": Rocket,
  "Grow Your Brand": TrendingUp,
  "Generate More Leads": Target,
  "Sell Online": ShoppingBag,
  "Automate Operations": Workflow,
};

const iconFor = (item, category) =>
  item.icon || itemIcons[item.title] || category.icon || Layers;

/* BADGE */

function Badge({ children }) {
  return (
    <span className="rounded border border-primary/20 bg-primary/15 px-2 py-0.5 text-[11px] font-medium leading-4 text-secondary">
      {children}
    </span>
  );
}

/* FEATURED VISUAL */

function FeaturedVisual({ icon: Icon = Layers, accent = "#7C3AED" }) {
  const sizes = [168, 132, 100];
  const border = ["26", "40", "5c"];
  const fill = ["0d", "16", "24"];
  const rotate = [8, -5, 0];

  return (
    <div className="relative my-5 flex h-48 items-center justify-center">
      {sizes.map((size, index) => (
        <span
          key={size}
          className="absolute rounded-[2rem] border"
          style={{
            width: size,
            height: size,
            borderColor: `${accent}${border[index]}`,
            background: `${accent}${fill[index]}`,
            transform: `rotate(${rotate[index]}deg)`,
          }}
        />
      ))}

      <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#272033] to-[#18181B] shadow-2xl shadow-black/30">
        <Icon
          size={34}
          strokeWidth={1.5}
          className="text-secondary"
        />

        <Sparkles
          size={14}
          className="absolute bottom-3 right-3 text-primary"
        />
      </div>

      <MousePointer2
        size={30}
        className="absolute bottom-6 right-[26%] fill-white text-white drop-shadow-lg"
      />
    </div>
  );
}

/* DESKTOP MEGA MENU */

function DesktopMegaMenu({ type, onClose }) {
  const menu = megaMenus[type];

  const [activeId, setActiveId] = useState(
    menu.categories[0]?.id
  );

  const current =
    menu.categories.find((category) => category.id === activeId) ||
    menu.categories[0];

  if (!current) return null;

  const featured = current.featured;

  return (
    <div className="mx-auto grid min-h-[430px] max-w-[1400px] grid-cols-[230px_minmax(0,1fr)_290px] gap-6 px-6 py-8 text-text-primary-dark xl:grid-cols-[290px_minmax(0,1fr)_350px] xl:gap-10 xl:px-8">

      {/* LEFT: CATEGORIES */}

      <div className="flex flex-col border-r border-border-primary-dark pr-6 xl:pr-8">
        <div className="space-y-1.5" role="tablist">
          {menu.categories.map((category) => {
            const Icon = category.icon || Layers;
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
                    ? "border border-primary/20 bg-primary/15 text-secondary"
                    : "border border-transparent text-text-secondary-dark hover:bg-background-secondary-dark hover:text-text-primary-dark"
                }`}
              >
                <Icon
                  size={18}
                  className={`shrink-0 ${
                    active ? "text-secondary" : "text-text-muted"
                  }`}
                />
                {category.title}
              </button>
            );
          })}
        </div>

        <Link
          href={menu.allLink}
          onClick={onClose}
          className="mt-auto inline-flex items-center gap-2 px-4 pt-6 text-sm font-semibold text-secondary transition-colors hover:text-primary"
        >
          {menu.allLabel}
          <ArrowUpRight size={16} />
        </Link>
      </div>

      {/* MIDDLE: ITEMS */}

      <div key={current.id}>
        {current.sections.map((section, index) => (
          <div
            key={index}
            className={
              index > 0
                ? "mt-8 border-t border-border-primary-dark pt-7"
                : ""
            }
          >
            {section.title && (
              <p className="mb-5 text-xs font-semibold uppercase tracking-wide text-text-muted">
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
                    <span className="text-[15px] font-semibold text-text-primary-dark transition-colors group-hover:text-secondary">
                      {item.title}
                    </span>

                    {item.badge && <Badge>{item.badge}</Badge>}
                  </span>

                  <span className="mt-1.5 block text-[15px] leading-6 text-text-secondary-dark">
                    {item.description}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT: FEATURED CARD */}

      <div className="flex flex-col rounded-2xl border border-border-primary-dark bg-background-secondary-dark p-6">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wide text-text-primary-dark">
            {featured.label}
          </p>

          <Link
            href={featured.link}
            onClick={onClose}
            aria-label={featured.button}
            className="text-text-secondary-dark transition-colors hover:text-secondary"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <FeaturedVisual
          icon={current.icon}
          accent={current.accent || "#7C3AED"}
        />

        <h3 className="text-xl font-semibold leading-snug text-text-primary-dark">
          {featured.title}
        </h3>

        <p className="mt-2 text-[15px] leading-6 text-text-secondary-dark">
          {featured.description}
        </p>

        <Link
          href={featured.link}
          onClick={onClose}
          className="mt-auto flex items-center justify-center rounded-xl bg-primary py-3.5 text-sm font-semibold text-white transition-colors hover:bg-secondary"
        >
          {featured.button}
        </Link>
      </div>
    </div>
  );
}

/* MOBILE CATEGORY LIST */

export function MobileCategoryList({ type, onSelect }) {
  const menu = megaMenus[type];

  if (!menu) return null;

  return (
    <div className="border-t border-border-primary-dark pb-2">
      {menu.categories.map((category) => {
        const Icon = category.icon || Layers;

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelect(category.id)}
            className="flex w-full cursor-pointer items-center gap-4 py-4 pl-5 text-left text-base text-text-secondary-dark transition-colors hover:text-secondary"
          >
            <Icon
              size={20}
              className="shrink-0 text-text-muted"
            />
            <span>{category.title}</span>
          </button>
        );
      })}
    </div>
  );
}

/* MOBILE CATEGORY DETAIL PANEL */

export function MobileCategoryPanel({
  type,
  categoryId,
  onBack,
  onClose,
}) {
  const menu = megaMenus[type];

  const category = menu?.categories.find(
    (item) => item.id === categoryId
  );

  if (!category) return null;

  return (
    <div className="h-full overflow-y-auto overscroll-contain bg-background-primary-dark px-5 pb-10 pt-5">

      {/* BACK BUTTON */}

      <button
        type="button"
        onClick={onBack}
        className="flex cursor-pointer items-center gap-4 py-3 text-[17px] font-medium text-text-primary-dark transition-colors hover:text-secondary"
      >
        <Undo2 size={22} className="shrink-0" />
        {category.title}
      </button>

      {/* CATEGORY ITEMS */}

      <div className="mt-5">
        {category.sections.map((section, index) => (
          <div
            key={index}
            className={index > 0 ? "mt-8" : ""}
          >
            {section.title && (
              <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-text-muted">
                {section.title}
              </p>
            )}

            <div className="space-y-8">
              {section.items.map((item) => {
                const Icon = iconFor(item, category);

                return (
                  <Link
                    key={item.title}
                    href={item.link}
                    onClick={onClose}
                    className="flex items-start gap-4"
                  >
                    <Icon
                      size={22}
                      className="mt-0.5 shrink-0 text-secondary"
                    />

                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-[17px] font-medium text-text-primary-dark transition-colors hover:text-secondary">
                          {item.title}
                        </span>

                        {item.badge && (
                          <Badge>{item.badge}</Badge>
                        )}
                      </span>

                      <span className="mt-1.5 block text-base leading-7 text-text-secondary-dark">
                        {item.description}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* CATEGORY CTA */}

      {category.featured?.link && (
        <Link
          href={category.featured.link}
          onClick={onClose}
          className="mt-10 flex w-full items-center justify-center rounded bg-primary py-4 text-base font-semibold text-white transition-colors hover:bg-secondary"
        >
          {category.featured.button}
        </Link>
      )}
    </div>
  );
}

/* EXPORTED DESKTOP MEGA MENU */

export default function MegaMenu({ type, onClose }) {
  if (!megaMenus[type]) return null;

  return (
    <DesktopMegaMenu
      type={type}
      onClose={onClose}
    />
  );
}
