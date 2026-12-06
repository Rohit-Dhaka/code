
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Database,
  Layers3,
  Server,
  Wrench,
} from "lucide-react";

const technologyGroups = [
  {
    id: "01",
    title: "Frontend Development",
    description: "Building modern, responsive, and interactive user interfaces.",
    icon: Code2,
    technologies: [
      { name: "HTML5", short: "HTML", color: "text-orange-600" },
      { name: "CSS3", short: "CSS", color: "text-blue-600" },
      { name: "JavaScript", short: "JS", color: "text-yellow-600" },
      { name: "TypeScript", short: "TS", color: "text-blue-700" },
      { name: "React", short: "RE", color: "text-cyan-600" },
      { name: "Next.js", short: "NX", color: "text-slate-950" },
      { name: "Tailwind CSS", short: "TW", color: "text-cyan-600" },
    ],
  },
  {
    id: "02",
    title: "Backend Development",
    description: "Creating secure, scalable, and reliable application logic.",
    icon: Server,
    technologies: [
      { name: "Node.js", short: "ND", color: "text-green-700" },
      { name: "Express.js", short: "EX", color: "text-slate-700" },
      { name: "Python", short: "PY", color: "text-yellow-700" },
      { name: "REST APIs", short: "API", color: "text-blue-600" },
      { name: "PHP", short: "PHP", color: "text-indigo-600" },
    ],
  },
  {
    id: "03",
    title: "Database & Storage",
    description: "Managing application data with dependable database systems.",
    icon: Database,
    technologies: [
      { name: "MongoDB", short: "MG", color: "text-green-700" },
      { name: "MySQL", short: "MY", color: "text-blue-700" },
      { name: "PostgreSQL", short: "PG", color: "text-indigo-700" },
      { name: "Firebase", short: "FB", color: "text-orange-600" },
      { name: "Supabase", short: "SB", color: "text-emerald-600" },
    ],
  },
  {
    id: "04",
    title: "Tools & Platforms",
    description: "Streamlining development, collaboration, and deployment.",
    icon: Wrench,
    technologies: [
      { name: "Git", short: "GT", color: "text-orange-600" },
      { name: "GitHub", short: "GH", color: "text-slate-900" },
      { name: "Figma", short: "FG", color: "text-purple-600" },
      { name: "Vercel", short: "VC", color: "text-slate-950" },
      { name: "Docker", short: "DK", color: "text-blue-600" },
      { name: "AWS", short: "AWS", color: "text-orange-600" },
    ],
  },
];

export default function TechnologiesSection() {
  return (
    <section className="bg-[#f7f9fc] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-7 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 border border-blue-100 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Our Technology Stack
            </span>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Powered By
              <br />
              <span className="text-blue-600">Modern Technology.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-slate-500">
            We choose the right tools for the right job. Our technology stack
            helps us build flexible, maintainable, and high-performing digital
            experiences.
          </p>
        </div>

        {/* Technology Groups */}
        <div className="grid gap-5 md:grid-cols-2">
          {technologyGroups.map((group) => {
            const Icon = group.icon;

            return (
              <div
                key={group.id}
                className="group border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5 sm:p-9"
              >
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>

                    <div>
                      <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                        Category {group.id}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold text-slate-950">
                        {group.title}
                      </h3>
                    </div>
                  </div>

                  <Layers3
                    size={20}
                    className="text-slate-300 transition-colors group-hover:text-blue-500"
                  />
                </div>

                <p className="mb-7 text-sm leading-7 text-slate-500">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {group.technologies.map((technology) => (
                    <div
                      key={technology.name}
                      className="flex items-center gap-2.5 border border-slate-200 bg-white px-3 py-2.5 transition-colors hover:border-blue-200 hover:bg-blue-50/50"
                    >
                      <span
                        className={`flex h-7 w-7 items-center justify-center bg-slate-100 text-[10px] font-bold ${technology.color}`}
                      >
                        {technology.short}
                      </span>

                      <span className="text-sm font-medium text-slate-700">
                        {technology.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 flex flex-col gap-6 bg-slate-950 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-blue-600 text-white">
              <Code2 size={23} />
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white sm:text-2xl">
                The right technology for your vision.
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                Have a specific technology or platform in mind? Let's discuss
                the best approach for your project.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Discuss Your Project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
