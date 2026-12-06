
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  ClipboardList,
  Code2,
  Rocket,
  Search,
  Sparkles,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Discovery & Research",
    subtitle: "Understanding Your Vision",
    description:
      "We start by understanding your business, target audience, challenges, and project requirements to establish a clear direction.",
    icon: Search,
    deliverables: ["Business Analysis", "Requirement Gathering", "Project Scope"],
    duration: "Planning Stage",
  },
  {
    number: "02",
    title: "Strategy & Planning",
    subtitle: "Creating The Roadmap",
    description:
      "We define the project structure, select suitable technologies, and create a practical roadmap for the entire development process.",
    icon: ClipboardList,
    deliverables: ["Project Roadmap", "Technology Selection", "Timeline"],
    duration: "Planning Stage",
  },
  {
    number: "03",
    title: "UI/UX Design",
    subtitle: "Designing The Experience",
    description:
      "We create intuitive layouts and visual experiences that make your digital product engaging, accessible, and easy to use.",
    icon: Sparkles,
    deliverables: ["Wireframes", "Visual Design", "Responsive Layouts"],
    duration: "Design Stage",
  },
  {
    number: "04",
    title: "Development & Testing",
    subtitle: "Turning Design Into Reality",
    description:
      "Our development process transforms approved designs into functional products, followed by testing and quality checks.",
    icon: Code2,
    deliverables: ["Frontend Development", "Backend Integration", "Quality Testing"],
    duration: "Development Stage",
  },
  {
    number: "05",
    title: "Launch & Support",
    subtitle: "Ready For The Real World",
    description:
      "We prepare your project for deployment, verify its functionality, and help you move forward with post-launch improvements.",
    icon: Rocket,
    deliverables: ["Deployment", "Final Review", "Ongoing Improvements"],
    duration: "Launch Stage",
  },
];

export default function ProcessSection() {
  return (
    <section className="overflow-hidden bg-slate-950 py-24 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              How We Work
            </span>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              From First Idea
              <br />
              To <span className="text-blue-400">Final Launch.</span>
            </h2>
          </div>

          <p className="max-w-lg text-base leading-8 text-slate-400 lg:justify-self-end">
            A clear and collaborative process keeps every project organized.
            From the first conversation to the final launch, every stage has a
            defined purpose.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          <div className="absolute bottom-10 left-[27px] top-10 hidden w-px bg-gradient-to-b from-blue-500 via-blue-500/40 to-transparent md:block" />

          <div className="space-y-5">
            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group relative grid gap-6 border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-blue-400/40 hover:bg-white/[0.06] sm:p-8 md:grid-cols-[80px_1fr_1fr] md:items-center md:gap-8"
                >
                  {/* Number and Icon */}
                  <div className="relative z-10 flex items-center gap-4 md:flex-col md:items-start">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-blue-400/30 bg-slate-950 text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={24} strokeWidth={1.7} />
                    </div>

                    <span className="text-sm font-semibold tracking-[0.2em] text-blue-400">
                      / {step.number}
                    </span>
                  </div>

                  {/* Main Content */}
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                      {step.subtitle}
                    </span>

                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {step.title}
                    </h3>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">
                      {step.description}
                    </p>
                  </div>

                  {/* Deliverables */}
                  <div className="border-t border-white/10 pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                        Key Deliverables
                      </span>

                      <span className="text-xs text-blue-400">
                        {step.duration}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {step.deliverables.map((deliverable) => (
                        <div
                          key={deliverable}
                          className="flex items-center gap-3 text-sm text-slate-300"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 bg-blue-400" />
                          {deliverable}
                        </div>
                      ))}
                    </div>
                  </div>

                  {index !== processSteps.length - 1 && (
                    <div className="absolute -bottom-4 left-7 z-20 hidden h-8 w-8 items-center justify-center bg-blue-600 text-white md:flex">
                      <ArrowDownRight size={16} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-2xl font-semibold sm:text-3xl">
              Have a project ready to begin?
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Let's discuss your idea and plan the next steps.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Start a Conversation
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
