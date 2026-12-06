
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Lightbulb,
  Target,
  Layers3,
} from "lucide-react";

const highlights = [
  {
    number: "01",
    title: "Creative Thinking",
    description:
      "We turn business ideas into thoughtful digital experiences through creative problem-solving.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Modern Technology",
    description:
      "We use modern development tools to build reliable and scalable digital products.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Business Focus",
    description:
      "Every project is approached with your business goals and customer experience in mind.",
    icon: Target,
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Who We Are
            </span>

            <h2 className="mt-5 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
              We Make Digital
              <span className="text-blue-600"> Ideas Happen.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-gray-500">
            We are a web development agency focused on creating meaningful
            digital experiences that connect technology, design, and business.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left Visual */}
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl bg-[#0B1220] p-8 sm:p-12">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/30 blur-[90px]" />
            <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-[90px]" />

            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                  Our Philosophy
                </span>

                <Layers3 className="text-blue-400" size={25} />
              </div>

              <div className="py-16">
                <h3 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                  Think
                  <span className="text-blue-400"> Beyond.</span>
                  <br />
                  Build
                  <span className="text-blue-400"> Better.</span>
                  <br />
                  Grow
                  <span className="text-blue-400"> Further.</span>
                </h3>

                <p className="mt-7 max-w-sm text-sm leading-7 text-gray-400">
                  Great digital products begin with a clear vision and are
                  built through thoughtful execution.
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <span className="text-sm text-gray-400">
                  Design meets technology
                </span>

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold leading-snug text-gray-950 sm:text-3xl">
              Your Vision Deserves More Than Just a Website.
            </h3>

            <p className="mt-5 text-base leading-8 text-gray-500">
              Your digital presence is often the first interaction customers
              have with your business. We combine strategy, design, and
              development to create websites that communicate your value and
              support your growth.
            </p>

            {/* Highlights */}
            <div className="mt-10 space-y-8">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className="flex gap-5 border-b border-gray-100 pb-7 last:border-0"
                  >
                    <span className="pt-1 text-sm font-bold text-blue-600">
                      {item.number}
                    </span>

                    <div className="flex flex-1 gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-600">
                        <Icon size={21} />
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-gray-900">
                          {item.title}
                        </h4>

                        <p className="mt-2 text-sm leading-7 text-gray-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-3 rounded bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                More About Us
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
