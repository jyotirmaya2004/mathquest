import Link from "next/link";
import { Navbar } from "@/components/navigation/Navbar";
import { Icon } from "@/components/ui/Icon";
import { TECHNIQUES } from "@/mathematics/engine";

export default function TechniquesPage() {
  const list = Object.values(TECHNIQUES);

  return (
    <div className="min-h-screen text-[#0f172a]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 pt-28 pb-20">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#a67c1e] uppercase">
              Sacred Compendium
            </p>
            <h1 className="font-display mt-2 text-3xl font-semibold text-[#111827] sm:text-4xl">
              Vedic Mathematics Sutras
            </h1>
          </div>
          <Link
            href="/game"
            className="inline-flex items-center gap-2 rounded-full bg-[#a67c1e] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase"
          >
            <Icon name="Compass" className="h-4 w-4" />
            Practice in Realms
          </Link>
        </div>

        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {list.map((tech) => (
            <article key={tech.id}>
              <h2 className="font-display text-xl font-medium text-[#111827]">
                {tech.name}
              </h2>
              <p className="mt-1 text-xs italic text-[#a67c1e]">
                {tech.sanskritName}
              </p>
              <p className="mt-3 text-sm text-[#5b6270]">
                {tech.shortExplanation}
              </p>

              <div className="mt-4 rounded-2xl bg-[#f8f7f4] p-4">
                <p className="font-display text-base text-[#a67c1e]">
                  {tech.example.problem} = {tech.example.answer}
                </p>
                <ul className="mt-2 space-y-1 text-xs text-[#111827]/80">
                  {tech.example.steps.map((step, idx) => (
                    <li key={idx}>• {step}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
