
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Quote,
  Star,
} from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote:
      "The team understood our requirements and translated our ideas into a clean, professional digital experience. The overall development process was structured and collaborative.",
    name: "Client Name",
    role: "Business Owner",
    company: "Company Name",
    initials: "CN",
    project: "Website Development",
  },
  {
    id: 2,
    quote:
      "Communication was clear throughout the project. We appreciated the attention to detail, thoughtful design decisions, and focus on building something practical for our business.",
    name: "Client Name",
    role: "Founder",
    company: "Company Name",
    initials: "CN",
    project: "Web Application",
  },
  {
    id: 3,
    quote:
      "The final experience was easy to navigate and worked smoothly across devices. The process helped us turn an initial concept into a much clearer digital product.",
    name: "Client Name",
    role: "Marketing Manager",
    company: "Company Name",
    initials: "CN",
    project: "E-commerce Development",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTestimonial = testimonials[activeIndex];

  const previousTestimonial = () => {
    setActiveIndex((current) =>
      current === 0 ? testimonials.length - 1 : current - 1
    );
  };

  const nextTestimonial = () => {
    setActiveIndex((current) =>
      current === testimonials.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section className="overflow-hidden bg-[#f7f9fc] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 border border-blue-100 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Client Experiences
            </span>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Words That
              <br />
              <span className="text-blue-600">Matter.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-slate-500">
            Strong partnerships are built on communication, collaboration, and
            delivering work that meets real business needs.
          </p>
        </div>

        {/* Testimonial Layout */}
        <div className="grid overflow-hidden bg-white shadow-sm lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left Panel */}
          <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-blue-600 p-8 text-white sm:p-12 lg:min-h-[480px]">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/15" />
            <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/15" />

            <div className="relative z-10">
              <Quote size={48} strokeWidth={1.2} className="text-blue-200" />

              <h3 className="mt-8 max-w-sm text-3xl font-semibold leading-tight sm:text-4xl">
                Building better experiences, together.
              </h3>

              <p className="mt-5 max-w-sm text-sm leading-7 text-blue-100">
                Every successful project begins with understanding the people
                and businesses behind it.
              </p>
            </div>

            <div className="relative z-10 mt-12 flex items-center justify-between border-t border-white/20 pt-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
                Client Feedback
              </span>

              <span className="text-sm font-semibold">
                0{activeIndex + 1} / 0{testimonials.length}
              </span>
            </div>
          </div>

          {/* Right Panel */}
          <div className="flex min-h-[480px] flex-col justify-between p-7 sm:p-12 lg:p-14">
            <div>
              {/* Rating */}
              <div className="mb-8 flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    fill="currentColor"
                    strokeWidth={1}
                  />
                ))}
                <span className="ml-3 text-xs font-medium text-slate-400">
                  Sample rating display
                </span>
              </div>

              {/* Quote */}
              <div className="min-h-[190px]">
                <p
                  key={activeTestimonial.id}
                  className="text-2xl font-medium leading-relaxed tracking-tight text-slate-800 sm:text-3xl"
                >
                  “{activeTestimonial.quote}”
                </p>
              </div>

              {/* Project Type */}
              <div className="mt-8 inline-flex border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600">
                {activeTestimonial.project}
              </div>
            </div>

            {/* Client and Navigation */}
            <div className="mt-12 flex flex-col justify-between gap-7 border-t border-slate-200 pt-7 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-slate-950 text-sm font-semibold text-white">
                  {activeTestimonial.initials}
                </div>

                <div>
                  <h4 className="font-semibold text-slate-950">
                    {activeTestimonial.name}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    {activeTestimonial.role} · {activeTestimonial.company}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={previousTestimonial}
                  aria-label="Previous testimonial"
                  className="flex h-11 w-11 items-center justify-center border border-slate-200 text-slate-700 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  <ArrowLeft size={18} />
                </button>

                <button
                  type="button"
                  onClick={nextTestimonial}
                  aria-label="Next testimonial"
                  className="flex h-11 w-11 items-center justify-center border border-slate-200 text-slate-700 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="max-w-lg text-sm leading-7 text-slate-500">
            Have a project in mind? Let's create an experience worth talking
            about.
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
