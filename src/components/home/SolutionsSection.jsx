
import Link from "next/link";
import {
  ArrowUpRight,
  Rocket,
  TrendingUp,
  Workflow,
  Globe,
  Zap,
  ShieldCheck,
} from "lucide-react";

const solutions = [
  {
    number: "01",
    title: "For Startups",
    description:
      "Build a strong digital foundation with a professional website that helps your startup launch, grow, and attract customers.",
    icon: Rocket,
    tags: ["Business Website", "MVP Development", "Brand Presence"],
    href: "/solutions/startups",
  },
  {
    number: "02",
    title: "For Growing Businesses",
    description:
      "Upgrade your online presence with scalable digital experiences designed to support your next stage of business growth.",
    icon: TrendingUp,
    tags: ["Website Redesign", "SEO Ready", "Lead Generation"],
    href: "/solutions/growing-businesses",
  },
  {
    number: "03",
    title: "For Enterprises",
    description:
      "Streamline complex operations with custom web applications and reliable digital systems built around your workflow.",
    icon: Workflow,
    tags: ["Custom Software", "Web Applications", "Integrations"],
    href: "/solutions/enterprises",
  },
  {
    number: "04",
    title: "For E-commerce Brands",
    description:
      "Create smooth shopping experiences that make it easier for customers to discover products and complete purchases.",
    icon: Globe,
    tags: ["Online Stores", "Payment Integration", "Product Management"],
    href: "/solutions/ecommerce",
  },
  {
    number: "05",
    title: "For Modern Teams",
    description:
      "Bring your team's ideas to life with practical digital tools that improve collaboration and everyday productivity.",
    icon: Zap,
    tags: ["Custom Dashboards", "Automation", "Internal Tools"],
    href: "/solutions/modern-teams",
  },
  {
    number: "06",
    title: "For Established Brands",
    description:
      "Improve your digital infrastructure with secure, maintainable, and performance-focused web experiences.",
    icon: ShieldCheck,
    tags: ["Performance", "Security", "Scalable Systems"],
    href: "/solutions/established-brands",
  },
];

export default function SolutionsSection() {
  return (
    <section className="bg-[#f7f9fc] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Solutions for Every Business
            </span>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Digital Solutions
              <br />
              Built Around{" "}
              <span className="text-blue-600">Your Goals.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-slate-500">
            Every business has different challenges. We create practical
            digital solutions that match your needs, goals, and stage of growth.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => {
            const Icon = solution.icon;

            return (
              <Link
                href={solution.href}
                key={solution.number}
                className="group flex min-h-[350px] flex-col border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5 sm:p-8"
              >
                <div className="mb-9 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <span className="text-sm font-semibold tracking-widest text-slate-300">
                    / {solution.number}
                  </span>
                </div>

                <h3 className="mb-4 text-2xl font-semibold tracking-tight text-slate-950">
                  {solution.title}
                </h3>

                <p className="mb-7 flex-1 text-sm leading-7 text-slate-500">
                  {solution.description}
                </p>

                <div className="mb-7 flex flex-wrap gap-2">
                  {solution.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-sm font-semibold text-slate-800 transition-colors group-hover:text-blue-600">
                    Explore Solution
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="text-slate-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 bg-slate-950 p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3 className="text-2xl font-semibold text-white sm:text-3xl">
              Have a unique business challenge?
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Let's discuss a solution that fits your requirements.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Discuss Your Project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
