
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Announcementbar() {
  return (
    <div
      data-announcement-bar
      className="relative z-[110] w-full bg-primary px-3 py-1 text-white sm:px-4"
    >
      <div className="mx-auto flex min-h-6 max-w-[1400px] items-center justify-center gap-2">
        <Sparkles
          size={15}
          className="hidden shrink-0 text-white/90 sm:block"
        />

        <p className="text-center text-[11px] font-medium leading-5 sm:text-sm">
          hihi
        </p>

        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold underline underline-offset-4 transition-opacity hover:opacity-75 sm:text-sm"
        >
          Lets Talk
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
