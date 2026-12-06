
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Palette,
  ShoppingCart,
  Smartphone,
  Search,
  Layers3,
  Monitor,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Fast, responsive and scalable websites designed to establish your brand and turn visitors into customers.",
    icon: Code2,
    tags: ["Next.js", "React", "Node.js"],
    slug: "website-development",
  },
  {
    number: "02",
    title: "UI/UX Design",
    description:
      "Intuitive and visually engaging interfaces that make digital products easier and more enjoyable to use.",
    icon: Palette,
    tags: ["Figma", "Wireframes", "Prototyping"],
    slug: "ui-ux-design",
  },
  {
    number: "03",
    title: "E-commerce Development",
    description:
      "Powerful online stores with smooth shopping experiences, product management and secure checkout.",
    icon: ShoppingCart,
    tags: ["Online Stores", "Payments", "Products"],
    slug: "ecommerce-development",
  },
  {
    number: "04",
    title: "Web Applications",
    description:
      "Custom web applications built around your business processes, workflows and operational needs.",
    icon: Layers3,
    tags: ["Dashboards", "APIs", "Automation"],
    slug: "web-applications",
  },
  {
    number: "05",
    title: "Responsive Web Design",
    description:
      "Consistent digital experiences that adapt beautifully across desktops, tablets and mobile devices.",
    icon: Smartphone,
    tags: ["Mobile First", "Responsive", "Accessibility"],
    slug: "responsive-web-design",
  },
  {
    number: "06",
    title: "SEO & Performance",
    description:
      "Search-friendly website structure and performance improvements that create a better user experience.",
    icon: Search,
    tags: ["Technical SEO", "Speed", "Optimization"],
    slug: "seo-performance",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="overflow-hidden bg-[#F8FAFF] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <div>
            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              What We Do
            </span>

            <h2 className="mt-5 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
              Services That Drive
              <span className="text-blue-600"> Digital Growth.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-base leading-8 text-gray-500">
              From creative design to powerful development, we provide
              digital services that help businesses build, improve and
              scale their online presence.
            </p>

            <Link
              href="/services"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition-colors hover:text-blue-800"
            >
              Explore All Services
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.number}
                href={`/services/${service.slug}`}
                className="group flex min-h-[330px] flex-col rounded-xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 sm:p-8"
              >
                {/* Top */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-wider text-gray-400">
                    / {service.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>
                </div>

                {/* Content */}
                <div className="mt-9">
                  <h3 className="text-xl font-bold text-gray-950 transition-colors group-hover:text-blue-600 sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {service.description}
                  </p>
                </div>

                {/* Bottom */}
                <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-gray-50 px-2.5 py-1.5 text-[10px] font-semibold text-gray-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-all group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col justify-between gap-6 rounded-xl bg-[#0B1220] p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-400">
              <Monitor size={17} />
              Have a Different Requirement?
            </div>

            <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Let's Build Something Unique.
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
              Tell us about your business challenges. We will help you
              find the right digital solution.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Discuss Your Project
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}
