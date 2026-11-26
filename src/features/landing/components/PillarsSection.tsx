import { HUERTANA_PILLARS_INTRO, HUERTANA_PRINCIPLES } from "../data/huertana.data";

export function PillarsSection() {
  return (
    <section
      id="pilares"
      aria-labelledby="pillars-heading"
      className="scroll-mt-16 border-t border-[#CCBFA4]/60 bg-[#FFFDF8] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <span className="font-ui text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#9B773C]">
            Nuestro método de elaboración
          </span>
          <h2
            id="pillars-heading"
            className="mt-1.5 font-serif text-2xl font-normal text-[#1B1B1B] sm:text-4xl"
          >
            Nuestros Pilares
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#1B1B1B]/80">
            {HUERTANA_PILLARS_INTRO}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 sm:gap-6">
          {HUERTANA_PRINCIPLES.map((pillar) => (
            <article
              key={pillar.num}
              className="flex flex-col justify-between rounded-2xl border border-[#CCBFA4] bg-[#FBF7EB] p-6 shadow-xs transition-colors hover:border-[#C09B5D]"
            >
              <div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#C09B5D]/20 font-ui text-xs font-bold text-[#9B773C]">
                  {pillar.num}
                </span>
                <h3 className="mt-4 font-serif text-xl font-medium text-[#1B1B1B]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#1B1B1B]/80">
                  {pillar.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
