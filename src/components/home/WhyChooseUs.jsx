
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  Clock3,
  Code2,
  Headset,
  Layers3,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react";

const advantages = [
  {
    number: "01",
    title: "Strategy Before Code",
    description:
      "We understand your business, audience, and objectives before choosing the right technology or starting development.",
    icon: BrainCircuit,
  },
  {
    number: "02",
    title: "Built Around Your Needs",
    description:
      "Every project is approached differently. We focus on solutions that match your actual requirements instead of generic templates.",
    icon: Target,
  },
  {
    number: "03",
    title: "Modern Technology",
    description:
      "We use modern development tools and reliable technologies to create fast, maintainable, and scalable digital products.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Quality-First Development",
    description:
      "From responsive layouts to performance optimization, we pay attention to the details that make a product dependable.",
    icon: BadgeCheck,
  },
  {
    number: "05",
    title: "Clear Communication",
    description:
      "Stay informed throughout the project with transparent updates, clear milestones, and direct communication.",
    icon: Headset,
  },
  {
    number: "06",
    title: "Support Beyond Launch",
    description:
      "Our work doesn't have to end at launch. We can help with improvements, maintenance, and future development.",
    icon: ShieldCheck,
  },
];

const workPrinciples = [
  {
    icon: Layers3,
    title: "Structured Process",
    description: "Clear stages from discovery to deployment.",
  },
  {
    icon: Workflow,
    title: "Scalable Approach",
    description: "Built to adapt as your business evolves.",
  },
  {
    icon: Clock3,
    title: "Focused Execution",
    description: "Practical planning and organized delivery.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="overflow-hidden bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              The Difference
            </span>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              More Than Just
              <br />
              <span className="text-blue-600">Development.</span>
            </h2>
          </div>

          <p className="max-w-lg text-base leading-8 text-slate-500 lg:justify-self-end">
            Great digital products need more than good code. They need clear
            thinking, thoughtful execution, and a genuine understanding of
            business goals.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left Visual */}
          <div className="relative flex min-h-[430px] flex-col justify-between overflow-hidden bg-slate-950 p-8 sm:p-10">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-blue-400/20" />
            <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-blue-400/20" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="relative z-10">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                Our Philosophy
              </span>

              <h3 className="mt-7 max-w-sm text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
                Think
                <span className="text-blue-400"> Better.</span>
                <br />
                Build
                <span className="text-blue-400"> Smarter.</span>
                <br />
                Grow
                <span className="text-blue-400"> Further.</span>
              </h3>

              <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
                We combine thoughtful strategy, modern engineering, and
                purposeful design to solve real business challenges.
              </p>
            </div>

            <div className="relative z-10 mt-12 flex items-center justify-between border-t border-white/10 pt-6">
              <div>
                <p className="text-sm font-semibold text-white">
                  Purpose-driven development
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  A smarter way to build digital products
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center bg-blue-600 text-white">
                <Code2 size={23} />
              </div>
            </div>
          </div>

          {/* Right Advantages */}
          <div className="grid gap-x-8 sm:grid-cols-2">
            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group border-b border-slate-200 py-7 first:pt-0 sm:even:pl-4"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>

                    <span className="text-xs font-semibold tracking-widest text-slate-300">
                      / {item.number}
                    </span>
                  </div>

                  <h3 className="mb-3 text-lg font-semibold text-slate-950">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Principles */}
        <div className="mt-16 grid gap-8 border-y border-slate-200 py-10 md:grid-cols-3">
          {workPrinciples.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-blue-50 text-blue-600">
                  <Icon size={21} />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-950">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
              Looking for the right development partner?
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Let's understand your requirements and plan your next project.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Let's Work Together
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
