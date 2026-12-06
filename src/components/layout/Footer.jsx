import Link from "next/link";

import {
  Facebook,
  Instagram,
  LinkedinIcon,
  Logo,
  Reddit,
  XTwitter,
  YouTube,
} from "../../assets/icons/icons";

import LogoName from "../../assets/images/svg/LogoName.svg";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "Careers", href: "/careers" },
];

const services = [
  { name: "Website Development", href: "/services/website-development" },
  { name: "UI/UX Design", href: "/services/ui-ux-design" },
  { name: "Web Applications", href: "/services/web-applications" },
  { name: "E-commerce Development", href: "/services/ecommerce" },
  { name: "Website Maintenance", href: "/services/maintenance" },
  { name: "SEO Optimization", href: "/services/seo" },
];

const supportLinks = [
  { name: "FAQs", href: "/faq" },
  { name: "Contact Us", href: "/contact" },
  { name: "Careers", href: "/careers" },
  { name: "Get a Quote", href: "/contact" },
];

const legalLinks = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms-and-conditions" },
  // { name: "Cookie Policy", href: "/cookie-policy" },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    Icon: LinkedinIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    Icon: Facebook,
  },
  {
    name: "X",
    href: "https://x.com/",
    Icon: XTwitter,
  },
  {
    name: "Reddit",
    href: "https://www.reddit.com/",
    Icon: Reddit,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    Icon: Instagram,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    Icon: YouTube,
  },
];

/* Reusable link column */
function LinkColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-base font-semibold text-white">{title}</h3>

      <ul className="mt-6 space-y-4 sm:space-y-5">
        {links.map((link) => (
          <li key={link.name}>
            <Link
              href={link.href}
              className="text-[15px] text-white/80 transition-colors duration-300 hover:text-blue-400"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  /* LogoName can be a static-import object ({ src }) or a plain string */
  const logoNameSrc = typeof LogoName === "string" ? LogoName : LogoName.src;

  return (
    <footer className="relative overflow-hidden bg-[#080808] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* =====================================
            FOOTER CARD
        ===================================== */}
        <div className="relative rounded-b-[28px] px-6 pb-8 pt-14 sm:px-10 lg:px-16 lg:pt-20">

          {/* Border that fades out at the top */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-b-[28px] border-x border-b border-white/70 [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_25%)] [mask-image:linear-gradient(to_bottom,transparent_0%,black_25%)]"
          />

          {/* Main footer */}
          <div className="relative grid gap-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20">

            {/* Company */}
            <div className="max-w-sm">
              <Link
                href="/"
                aria-label="MyAgency home"
                className="inline-flex items-center"
              >
                <Logo className="h-10 w-10" />
              </Link>

              <p className="mt-6 text-base leading-7 text-white/85">
                We design and develop modern websites, web applications, and
                digital solutions that help businesses grow and succeed online.
              </p>

              {/* Social Media */}
              <div className="mt-8 flex flex-wrap items-center gap-5">
                {socialLinks.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                    className="transition-transform duration-300 hover:-translate-y-1"
                  >
                    <Icon size={26} />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns (3 columns) */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-[auto_auto_auto] lg:gap-x-16">
              <LinkColumn title="Explore" links={quickLinks} />
              <LinkColumn title="Services" links={services} />
              <LinkColumn title="Support" links={supportLinks} />
            </div>
          </div>

          {/* Divider */}
          <div
            aria-hidden="true"
            className="relative mt-14 h-px w-full bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />

          {/* Bottom row */}
          <div className="relative mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-white/80 sm:text-base">
              © {new Date().getFullYear()} MyAgency. All rights reserved.
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-3 sm:gap-x-6">
              {legalLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-white/80 transition-colors hover:text-blue-400 sm:text-base"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* =====================================
            BIG BRAND IMAGE (LogoName.svg)
        ===================================== */}
        <div className="overflow-hidden pt-3 sm:pt-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoNameSrc}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none -mb-[3%] block h-auto w-full select-none brightness-0 invert opacity-[0.07]"
          />
        </div>
      </div>
    </footer>
  );
}