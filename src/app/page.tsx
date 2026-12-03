import Link from "next/link";
import { Navbar } from "@/components/navigation/Navbar";
import { HeroScene } from "@/components/landing/HeroScene";
import { Icon } from "@/components/ui/Icon";
import { WORLDS } from "@/data/worlds";

export default function HomePage() {
  return (
    <div className="min-h-screen text-[#0f172a]">
      <Navbar />
      <main>
        <HeroScene />

        {/* Atmospheric Realms Preview (No boxes, no horizontal lines) */}
        <section
          id="realms"
          className="mx-auto max-w-6xl px-6 py-24 sm:py-32"
        >
          <div className="mb-16 max-w-xl">
            <p className="text-xs font-medium tracking-[0.24em] text-[#a67c1e] uppercase">
              Eight Sacred Realms
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-wide text-[#111827] sm:text-4xl">
              Journey Through the Kingdoms of Calculation
            </h2>
          </div>

          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {WORLDS.map((world) => (
              <div key={world.id} className="flex flex-col justify-between">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs tracking-[0.2em] text-[#a67c1e] uppercase">
                      Realm 0{world.order}
                    </span>
                    <Icon
                      name={world.unlocked ? "Sparkles" : "Lock"}
                      className={
                        world.unlocked
                          ? "h-4 w-4 text-[#0f766e]"
                          : "h-4 w-4 text-[#5b6270]/50"
                      }
                    />
                  </div>
                  <h3 className="font-display text-lg font-medium text-[#111827]">
                    {world.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#5b6270]">{world.subtitle}</p>
                </div>

                <div className="mt-5">
                  {world.unlocked ? (
                    <Link
                      href="/game"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#a67c1e] uppercase hover:underline"
                    >
                      Enter Realm
                      <Icon name="ArrowRight" className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <span className="text-xs tracking-[0.16em] text-[#5b6270]/60 uppercase">
                      Sealed Realm
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
