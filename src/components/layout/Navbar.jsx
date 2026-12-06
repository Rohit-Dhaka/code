
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo, LogoIcon } from "../../assets/icons/icons";

import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  MessageCircle,
  X,
  Home,
  UserRound,
  BriefcaseBusiness,
  Lightbulb,
  FolderKanban,
  Newspaper,
  Phone,
} from "lucide-react";

import Container from "../common/Container";

import MegaMenu, {
  MobileCategoryList,
  MobileCategoryPanel,
} from "./MegaMenu";

const navLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "About", href: "/about", icon: UserRound },
  {
    name: "Services",
    href: "/services",
    mega: "services",
    icon: BriefcaseBusiness,
  },
  {
    name: "Solutions",
    href: "/solutions",
    mega: "solutions",
    icon: Lightbulb,
  },
  { name: "Portfolio", href: "/portfolio", icon: FolderKanban },
  { name: "Blog", href: "/blog", icon: Newspaper },
  { name: "Contact", href: "/contact", icon: Phone },
];

export default function Navbar() {
  const pathname = usePathname();

  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const timeoutRef = useRef(null);

  /* ANNOUNCEMENT BAR POSITION */

  useEffect(() => {
    let frame = null;

    const updatePosition = () => {
      frame = null;

      const announcement = document.querySelector(
        "[data-announcement-bar]"
      );

      const announcementBottom = announcement
        ? announcement.getBoundingClientRect().bottom
        : 0;

      document.documentElement.style.setProperty(
        "--mobile-sidebar-top",
        `${Math.max(0, Math.round(announcementBottom))}px`
      );
    };

    const scheduleUpdate = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(updatePosition);
    };

    const announcement = document.querySelector(
      "[data-announcement-bar]"
    );

    const resizeObserver = new ResizeObserver(scheduleUpdate);

    if (announcement) {
      resizeObserver.observe(announcement);
    }

    scheduleUpdate();

    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("scroll", scheduleUpdate, true);

    return () => {
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }

      resizeObserver.disconnect();
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("scroll", scheduleUpdate, true);

      document.documentElement.style.removeProperty(
        "--mobile-sidebar-top"
      );
    };
  }, []);

  /* ACTIVE NAVIGATION */

  const isActive = (href) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  /* DESKTOP MENU HANDLERS */

  const handleMenuEnter = (menu) => {
    clearTimeout(timeoutRef.current);
    setActiveMenu(menu);
  };

  const handleMenuLeave = () => {
    clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const toggleDesktopMenu = (menu) => {
    clearTimeout(timeoutRef.current);

    setActiveMenu((current) =>
      current === menu ? null : menu
    );
  };

  /* MOBILE MENU HANDLERS */

  const openMobileMenu = () => {
    clearTimeout(timeoutRef.current);

    setActiveMenu(null);
    setMobileDropdown(null);
    setDetail(null);
    setDetailOpen(false);
    setMobileOpen(true);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setDetailOpen(false);
    setMobileDropdown(null);
  };

  const toggleDropdown = (menu) => {
    setMobileDropdown((current) =>
      current === menu ? null : menu
    );
  };

  const openDetail = (menu, id) => {
    setDetail({ menu, id });
    setDetailOpen(true);
  };

  const closeAllMenus = () => {
    clearTimeout(timeoutRef.current);
    setActiveMenu(null);
    closeMobileMenu();
  };

  /* BODY SCROLL LOCK */

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  /* ESCAPE KEY */

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;

      if (detailOpen) {
        setDetailOpen(false);
      } else {
        closeMobileMenu();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen, detailOpen]);

  /* CLOSE ON DESKTOP RESIZE */

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        closeMobileMenu();
      }
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  /* CLOSE AFTER NAVIGATION */

  useEffect(() => {
    setActiveMenu(null);
    closeMobileMenu();
  }, [pathname]);

  /* CLEAR TIMEOUT */

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <header className="relative z-[150] w-full border-b border-border-primary-dark bg-background-primary-dark text-text-primary-dark">
      {/* MAIN NAVBAR */}

      <nav
        className={`relative z-[60] border-b border-border-primary-dark bg-background-primary-dark transition-opacity duration-200 ${
          mobileOpen ? "hidden" : "block"
        }`}
      >
        <Container className="flex h-16 items-center justify-between">
          {/* DESKTOP LOGO */}

          <Link
            href="/"
            onClick={closeAllMenus}
            aria-label="MyAgency Home"
            className="group hidden shrink-0 items-center lg:flex"
          >
            <Logo className="h-9 w-auto transition-transform duration-300 group-hover:scale-105" />
          </Link>

          {/* MOBILE LOGO */}

          <Link
            href="/"
            onClick={closeAllMenus}
            aria-label="MyAgency Home"
            className="flex shrink-0 items-center lg:hidden"
          >
            <LogoIcon className="h-9 w-9" />
          </Link>

          {/* DESKTOP NAVIGATION */}

          <div
            className="hidden h-full items-center gap-6 lg:flex xl:gap-8"
            onMouseLeave={handleMenuLeave}
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              const isMegaActive = activeMenu === link.mega;

              if (link.mega) {
                return (
                  <div
                    key={link.href}
                    className="flex h-16 items-center gap-1"
                    onMouseEnter={() => handleMenuEnter(link.mega)}
                  >
                    <Link
                      href={link.href}
                      className={`flex h-full items-center font-body text-sm font-medium transition-colors duration-200 ${
                        active || isMegaActive
                          ? "text-primary"
                          : "text-text-secondary-dark hover:text-primary"
                      }`}
                    >
                      {link.name}
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleDesktopMenu(link.mega)}
                      aria-label={`Toggle ${link.name} menu`}
                      aria-expanded={isMegaActive}
                      className="flex h-8 w-8 items-center justify-center rounded text-text-secondary-dark transition-colors duration-200 hover:bg-background-secondary-dark hover:text-primary"
                    >
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-300 ${
                          isMegaActive
                            ? "rotate-180 text-primary"
                            : ""
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => handleMenuEnter(null)}
                  className={`flex h-16 items-center font-body text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "text-primary"
                      : "text-text-secondary-dark hover:text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* DESKTOP CTA */}

          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded bg-primary px-5 py-2.5 font-body text-sm font-semibold text-white transition-colors duration-200 hover:bg-secondary lg:inline-flex"
          >
            Lets Talk
            <ArrowUpRight size={17} />
          </Link>

          {/* MOBILE HAMBURGER */}

          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation"
            aria-expanded={mobileOpen}
            aria-controls="mobile-sidebar"
            className="flex h-11 w-11 shrink-0 items-center justify-center text-text-primary-dark transition-colors duration-200 hover:text-primary lg:hidden"
          >
            <Menu size={27} />
          </button>
        </Container>
      </nav>

      {/* DESKTOP MEGA MENU */}

      {activeMenu && (
        <div
          className="absolute left-0 top-full hidden w-full border-t border-border-primary-dark bg-background-primary-dark shadow-xl shadow-black/20 lg:block"
          onMouseEnter={() => clearTimeout(timeoutRef.current)}
          onMouseLeave={handleMenuLeave}
        >
          <MegaMenu
            key={activeMenu}
            type={activeMenu}
            onClose={closeAllMenus}
          />
        </div>
      )}

      {/* MOBILE BACKDROP */}

      <div
        aria-hidden="true"
        onClick={closeMobileMenu}
        style={{ top: "var(--mobile-sidebar-top, 0px)" }}
        className={`fixed bottom-0 left-0 right-0 z-[160] bg-black/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* MOBILE SIDEBAR */}

      <aside
        id="mobile-sidebar"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        aria-hidden={!mobileOpen}
        style={{
          top: "var(--mobile-sidebar-top, 0px)",
          height: "calc(100dvh - var(--mobile-sidebar-top, 0px))",
        }}
        className={`fixed right-0 z-[170] flex w-full flex-col overflow-hidden border-l border-border-primary-dark bg-background-primary-dark shadow-2xl shadow-black/40 transition-transform duration-300 ease-out sm:w-[420px] lg:hidden ${
          mobileOpen
            ? "visible translate-x-0"
            : "invisible translate-x-full"
        }`}
      >
        {/* SIDEBAR HEADER */}

        <div className="relative z-20 flex h-16 min-h-16 w-full shrink-0 flex-row items-center justify-between border-b border-border-primary-dark bg-background-primary-dark px-5">
          {/* LOGO LEFT */}

          <Link
            href="/"
            onClick={closeAllMenus}
            aria-label="MyAgency Home"
            className="flex h-12 shrink-0 items-center justify-start"
          >
            <LogoIcon className="h-9 w-9" />
          </Link>

          {/* CLOSE RIGHT */}

          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close navigation"
            className="flex h-11 w-11 shrink-0 items-center justify-center text-text-primary-dark transition-colors duration-200 hover:text-primary"
          >
            <X size={27} />
          </button>
        </div>

        {/* SCROLLABLE NAVIGATION CONTENT */}

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-10 pt-3">
          <nav>
            {navLinks.map((link) => {
              const active = isActive(link.href);
              const Icon = link.icon;

              const rowClass = `flex w-full items-center justify-between py-5 text-left font-body text-[17px] leading-7 transition-colors duration-200 ${
                active
                  ? "text-primary"
                  : "text-text-secondary-dark hover:text-primary"
              }`;

              const content = (
                <>
                  <span className="flex items-center gap-4">
                    <Icon
                      size={21}
                      strokeWidth={1.7}
                      className={`shrink-0 transition-colors duration-200 ${
                        active
                          ? "text-primary"
                          : "text-text-muted"
                      }`}
                    />

                    <span>{link.name}</span>
                  </span>

                  {link.mega && (
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-text-muted transition-transform duration-300 ${
                        mobileDropdown === link.mega
                          ? "rotate-180 text-primary"
                          : ""
                      }`}
                    />
                  )}
                </>
              );

              if (link.mega) {
                const isOpen = mobileDropdown === link.mega;

                return (
                  <div
                    key={link.href}
                    className="border-b border-border-primary-dark"
                  >
                    <button
                      type="button"
                      onClick={() => toggleDropdown(link.mega)}
                      aria-expanded={isOpen}
                      className={rowClass}
                    >
                      {content}
                    </button>

                    <div
                      inert={!isOpen}
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <MobileCategoryList
                          type={link.mega}
                          onSelect={(id) =>
                            openDetail(link.mega, id)
                          }
                        />
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={`${rowClass} border-b border-border-primary-dark`}
                >
                  {content}
                </Link>
              );
            })}
          </nav>

          {/* MOBILE CTA */}

          <Link
            href="/contact"
            onClick={closeMobileMenu}
            className="mt-6 flex w-full items-center justify-center gap-3 rounded bg-primary px-5 py-4 font-body text-sm font-semibold text-white transition-colors duration-200 hover:bg-secondary"
          >
            <MessageCircle size={17} />
            Lets Talk
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* CATEGORY DETAIL PANEL */}

        <div
          aria-hidden={!detailOpen}
          className={`absolute inset-x-0 bottom-0 top-16 z-10 border-l border-border-primary-dark bg-background-primary-dark transition-all duration-300 ease-out ${
            detailOpen
              ? "visible translate-x-0"
              : "invisible translate-x-full"
          }`}
        >
          {detail && (
            <MobileCategoryPanel
              key={`${detail.menu}-${detail.id}`}
              type={detail.menu}
              categoryId={detail.id}
              onBack={() => setDetailOpen(false)}
              onClose={closeMobileMenu}
            />
          )}
        </div>
      </aside>
    </header>
  );
}
