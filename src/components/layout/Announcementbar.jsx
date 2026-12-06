
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Announcementbar() {
  return (
    <div className="relative z-50 overflow-hidden bg-blue-600 px-4 py-1 text-white">
      <div className="mx-auto flex items-center justify-center gap-2">

        <Sparkles
          size={15}
          className="hidden shrink-0 sm:block"
        />

        <p className="text-center text-xs font-medium sm:text-sm">
          Have a project in mind? Lets build something amazing together.
        </p>

        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold underline underline-offset-4 transition-opacity hover:opacity-75 sm:text-sm"
        >
          Lets Talk
          <ArrowRight size={14} />
        </Link>

      </div>
    </div>
  );
}
