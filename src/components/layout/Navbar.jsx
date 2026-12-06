"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo, LogoIcon } from "../../assets/icons/icons";

import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  Home,
  Info,
  Layers,
  Lightbulb,
  Mail,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";

import Container from "../common/Container";

import MegaMenu, {
  MobileCategoryList,
  MobileCategoryPanel,
} from "./MegaMenu";

const navLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "About", href: "/about", icon: Info },
  { name: "Services", href: "/services", icon: Layers, mega: "services" },
  { name: "Solutions", href: "/solutions", icon: Lightbulb, mega: "solutions" },
  { name: "Portfolio", href: "/portfolio", icon: Briefcase },
  { name: "Blog", href: "/blog", icon: BookOpen },
  { name: "Contact", href: "/contact", icon: Mail },
];

/* CSS variable that always holds the visible height of the announcement bar.
   Header, backdrop and sidebar all use it, so they start BELOW the bar and
   the bar stays visible while the sidebar is open. */
const OFFSET = "var(--announcement-offset, 0px)";

export default function Navbar() {
  const pathname = usePathname();

  const [activeMenu, setActiveMenu] = useState(null);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const headerRef = useRef(null);
  const timeoutRef = useRef(null);

  /* =========================================
     ANNOUNCEMENT BAR OFFSET (live)

     Your announcement bar element needs: data-announcement-bar

     - Works if the bar is fixed / sticky / normal (scrolls away)
     - Works if the bar mounts late or gets dismissed
     - Writes a CSS variable, so no re-render on scroll
  ========================================= */

  useEffect(() => {
    let frame = 0;
    let observedElement = null;

    const resizeObserver = new ResizeObserver(() => schedule());

    function update() {
      frame = 0;

      const element = document.querySelector("[data-announcement-bar]");

      if (element !== observedElement) {
        if (observedElement) resizeObserver.unobserve(observedElement);
        if (element) resizeObserver.observe(element);
        observedElement = element;
      }

      const offset = element
        ? Math.max(0, Math.round(element.getBoundingClientRect().bottom))
        : 0;

      headerRef.current?.style.setProperty(
        "--announcement-offset",
        `${offset}px`
      );
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    /* Catches the bar being added / removed after the first render */
    const mutationObserver = new MutationObserver(schedule);
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  /* Desktop Menu Handlers */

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
    setActiveMenu((current) => (current === menu ? null : menu));
  };

  /* Mobile Menu Handlers */

  const openMobileMenu = () => {
    clearTimeout(timeoutRef.current);
    setActiveMenu(null);
    setMobileDropdown(null);
    setDetailOpen(false);
    setMobileOpen(true);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setDetailOpen(false);
    setMobileDropdown(null);
  };

  const toggleDropdown = (menu) => {
    setMobileDropdown((current) => (current === menu ? null : menu));
  };

  const openDetail = (menu, id) => {
    setDetail({ menu, id });
    setDetailOpen(true);
  };

  const closeDetail = () => setDetailOpen(false);

  const closeAllMenus = () => {
    clearTimeout(timeoutRef.current);
    setActiveMenu(null);
    closeMobileMenu();
  };

  /* Lock Body Scroll */

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* Escape Key */

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;

      if (detailOpen) {
        setDetailOpen(false);
      } else {
        setMobileOpen(false);
        setMobileDropdown(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, detailOpen]);

  /* Close Mobile Menu on Desktop Resize */

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
        setDetailOpen(false);
        setMobileDropdown(null);
      }
    };

    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* Close Menus After Navigation */

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
    setDetailOpen(false);
    setMobileDropdown(null);
  }, [pathname]);

  /* Clear Timeout */

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky z-50 w-full bg-[#080808] text-white"
      style={{ top: OFFSET }}
    >
      {/* Main Navbar */}

      <nav className="relative z-[60] border-b border-white/10 bg-[#080808]">
        <Container className="flex h-20 items-center justify-between">

          {/* Desktop Logo */}

          <Link
            href="/"
            onClick={closeAllMenus}
            aria-label="MyAgency Home"
            className="group hidden shrink-0 items-center lg:flex"
          >
            <Logo className="h-10 w-auto transition-transform duration-300 group-hover:scale-105" />
          </Link>

          {/* Mobile Logo Icon */}

          <Link
            href="/"
            onClick={closeAllMenus}
            aria-label="MyAgency Home"
            className="flex shrink-0 items-center lg:hidden"
          >
            <LogoIcon className="h-10 w-10" />
          </Link>

          {/* Desktop Navigation */}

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
                    className="flex h-20 items-center gap-1"
                    onMouseEnter={() => handleMenuEnter(link.mega)}
                  >
                    <Link
                      href={link.href}
                      className={`flex h-full items-center font-body text-sm font-medium transition-colors ${
                        active || isMegaActive
                          ? "text-white"
                          : "text-white/60 hover:text-white"
                      }`}
                    >
                      {link.name}
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleDesktopMenu(link.mega)}
                      aria-label={`Toggle ${link.name} menu`}
                      aria-expanded={isMegaActive}
                      className="flex h-8 w-8 items-center justify-center rounded text-white/50 transition-colors hover:bg-white/10 hover:text-blue-400"
                    >
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-300 ${
                          isMegaActive ? "rotate-180 text-blue-400" : ""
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
                  className={`flex h-full items-center font-body text-sm font-medium transition-colors ${
                    active ? "text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}

          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded bg-white px-5 py-3 font-body text-sm font-semibold text-black transition-colors hover:bg-blue-100 lg:inline-flex"
          >
            Lets Talk
            <ArrowUpRight size={17} />
          </Link>

          {/* Mobile Hamburger */}

          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation"
            aria-expanded={mobileOpen}
            aria-controls="mobile-sidebar"
            className="flex h-11 w-11 items-center justify-center rounded border border-white/15 text-white lg:hidden"
          >
            <Menu size={22} />
          </button>
        </Container>
      </nav>

      {/* Desktop Mega Menu */}

      {activeMenu && (
        <div
          className="absolute left-0 top-full hidden w-full border-t border-white/10 bg-[#080808] shadow-2xl lg:block"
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

      {/* Mobile Backdrop (starts below the announcement bar) */}

      <div
        aria-hidden="true"
        onClick={closeMobileMenu}
        style={{ top: OFFSET }}
        className={`fixed bottom-0 left-0 right-0 z-[75] bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile Sidebar (starts below the announcement bar) */}

      <aside
        id="mobile-sidebar"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        aria-hidden={!mobileOpen}
        style={{
          top: OFFSET,
          height: `calc(100dvh - ${OFFSET})`,
        }}
        className={`fixed right-0 z-[80] w-full overflow-hidden bg-[#080808] shadow-2xl shadow-black transition-all duration-300 ease-out sm:w-[420px] lg:hidden ${
          mobileOpen
            ? "visible translate-x-0"
            : "invisible translate-x-full"
        }`}
      >
        {/* Main Sidebar */}

        <div className="flex h-full flex-col">

          {/* Mobile Top Bar */}

          <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-5">

            {/* Only LogoIcon on Mobile */}

            <Link
              href="/"
              onClick={closeAllMenus}
              aria-label="MyAgency Home"
              className="flex items-center"
            >
              <LogoIcon className="h-10 w-10" />
            </Link>

            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close navigation"
              className="flex h-11 w-11 items-center justify-center rounded border border-white/15 text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Mobile Links */}

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-10 pt-5">
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-white/40">
              Menu
            </p>

            <nav className="divide-y divide-white/10">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.href);

                const rowClass = `flex w-full items-center gap-4 py-4 text-left font-body text-base transition-colors ${
                  active ? "text-blue-400" : "text-white/85 hover:text-white"
                }`;

                if (link.mega) {
                  const isOpen = mobileDropdown === link.mega;

                  return (
                    <div key={link.href}>
                      <button
                        type="button"
                        onClick={() => toggleDropdown(link.mega)}
                        aria-expanded={isOpen}
                        className={rowClass}
                      >
                        <Icon size={20} className="shrink-0" />

                        <span className="flex-1">{link.name}</span>

                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-300 ${
                            isOpen
                              ? "rotate-180 text-blue-400"
                              : "text-white/40"
                          }`}
                        />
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
                            onSelect={(id) => openDetail(link.mega, id)}
                            onClose={closeMobileMenu}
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
                    className={rowClass}
                  >
                    <Icon size={20} className="shrink-0" />
                    <span className="flex-1">{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Mobile CTA */}

            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded bg-white px-5 py-4 font-body text-sm font-semibold text-black transition-colors hover:bg-blue-100"
            >
              <MessageCircle size={17} />
              Lets Talk
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* Mobile Category Detail Page */}

        <div
          aria-hidden={!detailOpen}
          className={`absolute inset-0 z-10 bg-[#080808] transition-all duration-300 ease-out ${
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
              onBack={closeDetail}
              onClose={closeMobileMenu}
            />
          )}
        </div>
      </aside>
    </header>
  );
}