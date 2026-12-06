
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Sparkles,
  MoveUpRight,
} from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0B1220] py-24 sm:py-32"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-indigo-600/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        {/* Top Label */}
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
          <Sparkles size={16} />
          Let s Work Together
        </div>

        {/* Main Content */}
        <div className="mt-10 grid gap-14 lg:grid-cols-2 lg:items-end">

          {/* Left Content */}
          <div>
            <h2 className="max-w-3xl text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Have a Project
              <br />
              in <span className="text-blue-500">Mind?</span>
              <br />
              Let s Build It.
            </h2>

            <p className="mt-8 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              Every great project starts with a conversation. Tell us about
              your idea, your goals, and what you want to achieve. Le s
              create something meaningful together.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-3 rounded bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Start Your Project
              <ArrowUpRight size={19} />
            </Link>
          </div>

          {/* Right Content */}
          <div className="lg:pl-12">

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-10">

              <div className="flex h-14 w-14 items-center justify-center rounded bg-blue-600 text-white">
                <MessageCircle size={27} />
              </div>

              <h3 className="mt-8 text-2xl font-bold text-white sm:text-3xl">
                Let s Discuss Your Idea.
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                Whether you need a business website, web application, or
                complete digital solution, we are ready to understand your
                requirements.
              </p>

              <div className="mt-9 space-y-5 border-t border-white/10 pt-7">

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Mail className="text-blue-400" size={21} />
                    <span className="text-sm font-medium text-gray-300">
                      Project Inquiries
                    </span>
                  </div>

                  <MoveUpRight className="text-gray-500" size={18} />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Sparkles className="text-blue-400" size={21} />
                    <span className="text-sm font-medium text-gray-300">
                      Creative Solutions
                    </span>
                  </div>

                  <MoveUpRight className="text-gray-500" size={18} />
                </div>

              </div>

              <Link
                href="/contact"
                className="mt-9 flex w-full items-center justify-center gap-2 rounded border border-white/15 px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-blue-500 hover:bg-blue-600"
              >
                Contact Our Team
                <ArrowUpRight size={18} />
              </Link>

            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="mt-24 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-500">
            Have an idea? We would love to hear about it.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
          >
            Tell Us About Your Project
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}
