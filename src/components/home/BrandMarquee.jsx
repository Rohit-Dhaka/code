
const technologies = [
  "Next.js",
  "React",
  "Node.js",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "MongoDB",
  "Express.js",
];

export default function BrandMarquee() {
  return (
    <section
      id="brand-marquee"
      className="overflow-hidden border-y border-gray-100 bg-white py-8"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="mb-7 text-center text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">
          Technologies We Work With
        </p>
      </div>

      <div className="flex overflow-hidden">
        <div className="marquee-track flex w-max shrink-0 items-center">
          {[...technologies, ...technologies].map((technology, index) => (
            <div
              key={`${technology}-${index}`}
              className="flex items-center gap-8 px-6 sm:gap-12 sm:px-8"
            >
              <span className="whitespace-nowrap text-xl font-bold tracking-tight text-gray-400 transition-colors hover:text-blue-600 sm:text-2xl">
                {technology}
              </span>

              <span className="h-2 w-2 shrink-0 rounded-full bg-blue-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
