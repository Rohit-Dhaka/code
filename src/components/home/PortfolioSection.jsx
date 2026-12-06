
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  Layers3,
  Monitor,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "E-commerce Experience",
    category: "E-commerce Development",
    description:
      "A modern shopping experience focused on product discovery, intuitive navigation, and a seamless checkout journey.",
    type: "E-COMMERCE",
    year: "2026",
    image: "/images/projects/project-01.jpg",
    imageStyle: "from-blue-950 via-blue-800 to-cyan-500",
    size: "large",
    href: "/portfolio/ecommerce-experience",
    technologies: ["Next.js", "Tailwind CSS", "Node.js"],
  },
  {
    number: "02",
    title: "Creative Agency Website",
    category: "Website Development",
    description:
      "A bold digital identity with expressive layouts and engaging visual interactions.",
    type: "AGENCY WEBSITE",
    year: "2026",
    image: "/images/projects/project-02.jpg",
    imageStyle: "from-purple-950 via-violet-800 to-pink-500",
    size: "small",
    href: "/portfolio/creative-agency",
    technologies: ["React", "Framer Motion"],
  },
  {
    number: "03",
    title: "Business Management Platform",
    category: "Web Application",
    description:
      "A structured dashboard experience designed to simplify business operations and everyday workflows.",
    type: "WEB APPLICATION",
    year: "2026",
    image: "/images/projects/project-03.jpg",
    imageStyle: "from-emerald-950 via-teal-800 to-lime-500",
    size: "small",
    href: "/portfolio/business-platform",
    technologies: ["React", "Node.js", "MongoDB"],
  },
];

export default function PortfolioSection() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-7 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Selected Projects
            </span>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Ideas Into
              <br />
              <span className="text-blue-600">Digital Reality.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-base leading-8 text-slate-500">
              Explore a selection of digital experiences and development
              concepts that demonstrate our approach to solving business
              challenges.
            </p>

            <Link
              href="/portfolio"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800"
            >
              Explore All Projects
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* Projects */}
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <Link
              href={project.href}
              key={project.number}
              className={`group block ${
                project.size === "large" ? "md:col-span-2" : ""
              }`}
            >
              {/* Project Preview */}
              <div
                className={`relative isolate overflow-hidden bg-gradient-to-br ${
                  project.imageStyle
                } ${
                  project.size === "large"
                    ? "aspect-[16/8] sm:aspect-[16/7]"
                    : "aspect-[16/11]"
                }`}
              >
                <div className="absolute inset-0 -z-10 flex items-center justify-center">
                  <div className="absolute h-64 w-64 rounded-full border border-white/20" />
                  <div className="absolute h-48 w-48 rounded-full border border-white/20" />
                  <div className="absolute h-32 w-32 rounded-full bg-white/10 blur-2xl" />
                </div>

                {/* Replace with actual project image */}
                {/* <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                /> */}

                <div className="absolute inset-0 bg-slate-950/10 transition-colors duration-300 group-hover:bg-slate-950/20" />

                {/* Top Information */}
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between sm:left-8 sm:right-8 sm:top-8">
                  <span className="border border-white/30 bg-black/10 px-3 py-2 text-[10px] font-semibold tracking-[0.16em] text-white backdrop-blur-md">
                    {project.type}
                  </span>

                  <span className="text-xs font-semibold tracking-widest text-white/80">
                    {project.year}
                  </span>
                </div>

                {/* Center Preview Element */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[78%] max-w-2xl overflow-hidden border border-white/30 bg-white/95 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
                    <div className="flex items-center gap-1.5 border-b border-slate-200 px-4 py-3">
                      <span className="h-2 w-2 rounded-full bg-red-400" />
                      <span className="h-2 w-2 rounded-full bg-yellow-400" />
                      <span className="h-2 w-2 rounded-full bg-green-400" />
                      <div className="ml-3 h-2 w-1/3 bg-slate-200" />
                    </div>

                    <div className="grid grid-cols-[1.1fr_0.9fr] gap-3 p-4 sm:gap-5 sm:p-7">
                      <div className="flex flex-col justify-center">
                        <div className="mb-3 h-2 w-12 bg-blue-500 sm:w-16" />
                        <div className="mb-2 h-3 w-full bg-slate-800 sm:h-4" />
                        <div className="h-3 w-3/4 bg-slate-800 sm:h-4" />
                        <div className="mt-3 h-2 w-full bg-slate-200" />
                        <div className="mt-2 h-2 w-4/5 bg-slate-200" />
                        <div className="mt-4 h-6 w-20 bg-blue-600 sm:h-8 sm:w-28" />
                      </div>

                      <div className="flex items-center justify-center bg-slate-100 p-3 sm:p-6">
                        <div className="flex aspect-square w-full max-w-36 items-center justify-center bg-gradient-to-br from-blue-200 to-blue-500">
                          <Monitor
                            size={40}
                            className="text-white sm:h-14 sm:w-14"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Label */}
                <div className="absolute bottom-5 left-5 flex items-center gap-2 text-xs font-semibold text-white sm:bottom-8 sm:left-8">
                  <Layers3 size={15} />
                  PROJECT / {project.number}
                </div>

                <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center bg-white text-slate-950 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white sm:bottom-8 sm:right-8">
                  <ExternalLink size={18} />
                </div>
              </div>

              {/* Project Details */}
              <div className="flex flex-col justify-between gap-5 border-b border-slate-200 py-6 sm:flex-row sm:items-start">
                <div className="max-w-xl">
                  <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                    {project.category}
                  </span>

                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 transition-colors group-hover:text-blue-600">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-500"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-slate-200 text-slate-500 transition-all group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                  <ArrowUpRight size={19} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="max-w-lg text-sm leading-7 text-slate-500">
            Have an idea for your next digital project? Let s turn it into
            something meaningful.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Start Your Project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
