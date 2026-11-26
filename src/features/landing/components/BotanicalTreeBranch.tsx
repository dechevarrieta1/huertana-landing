"use client";

import { motion } from "motion/react";
import { Utensils } from "lucide-react";
import type { CatalogSubgroup } from "../types/huertana.types";
import { SubcategoryVectorGlyph } from "./SubcategoryVectorGlyph";

interface BotanicalTreeBranchProps {
  group: CatalogSubgroup;
  showHeader?: boolean;
}

/**
 * Renderiza una subcategoría como un diagrama botánico tipo árbol/tallo:
 * un tronco central del que brotan ramitas alternadas hacia cada ítem,
 * sin tarjetas rectangulares.
 */
export function BotanicalTreeBranch({
  group,
  showHeader = true,
}: BotanicalTreeBranchProps) {
  return (
    <div className="relative py-2">
      {/* Cabecera orgánica de la rama */}
      {showHeader && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mx-auto max-w-2xl text-center mb-6"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C09B5D]/60 bg-[#FBF7EB] px-4 py-1.5">
            <span className="text-[#9B773C]">
              <SubcategoryVectorGlyph
                subgroupId={group.id}
                className="h-5 w-5"
              />
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-medium text-[#1B1B1B]">
              {group.title}
            </h3>
          </div>
          {group.intro && (
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#1B1B1B]/75">
              {group.intro}
            </p>
          )}
        </motion.div>
      )}

      {/* Árbol / Diagrama de ítems desprendiéndose del tallo */}
      <div className="relative mx-auto max-w-4xl">
        {group.items.map((item, idx) => {
          const isLeft = idx % 2 === 0;
          const isLast = idx === group.items.length - 1;
          const rowDelay = Math.min(idx * 0.08, 0.55);

          return (
            <div key={item.name} className="relative">
              {/* DESKTOP (md+): Tronco central con ramas alternadas izquierda/derecha */}
              <div className="hidden md:grid md:grid-cols-[1fr_72px_1fr] items-stretch">
                {/* Columna Izquierda */}
                <div className="flex items-center justify-end py-4 pr-2">
                  {isLeft && (
                    <motion.article
                      initial={{ opacity: 0, x: 22, scale: 0.94 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 22,
                        delay: rowDelay + 0.12,
                      }}
                      className="group max-w-sm text-right flex items-start justify-end gap-3.5"
                    >
                      <div className="pt-0.5">
                        <h4 className="font-serif text-xl font-medium text-[#1B1B1B] transition-colors group-hover:text-[#9B773C]">
                          {item.name}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-[#1B1B1B]/75">
                          {item.description}
                        </p>
                        {item.pairings && item.pairings.length > 0 && (
                          <p className="mt-2 inline-flex flex-wrap items-center justify-end gap-x-1.5 gap-y-1 font-ui text-[10px] uppercase tracking-[0.12em] text-[#9B773C]">
                            <Utensils className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span>{item.pairings.join(" · ")}</span>
                          </p>
                        )}
                      </div>

                      {/* Nodo botánico en la punta de la rama */}
                      <motion.span
                        whileHover={{ scale: 1.15, rotate: -6 }}
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C09B5D] bg-[#FBF7EB] text-[#9B773C] shadow-xs transition-colors group-hover:bg-[#C09B5D] group-hover:text-[#1B1B1B]"
                      >
                        <SubcategoryVectorGlyph
                          subgroupId={group.id}
                          className="h-5 w-5"
                        />
                      </motion.span>
                    </motion.article>
                  )}
                </div>

                {/* Columna Central: Tronco + Ramita curva SVG */}
                <div className="relative flex items-center justify-center">
                  {/* Línea vertical del tronco */}
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.35, delay: rowDelay, ease: "easeOut" }}
                    style={{ originY: 0 }}
                    className={`w-[2px] bg-gradient-to-b from-[#C09B5D] to-[#C09B5D]/65 ${
                      isLast ? "h-1/2 self-start" : "h-full"
                    }`}
                  />

                  {/* Ramita curva hacia izquierda o derecha */}
                  <svg
                    viewBox="0 0 72 64"
                    className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                    aria-hidden="true"
                  >
                    {/* Nudo del tronco */}
                    <motion.circle
                      cx="36"
                      cy="32"
                      r="3.5"
                      fill="#C09B5D"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: rowDelay + 0.05, duration: 0.25 }}
                    />
                    {/* Rama saliendo al ítem */}
                    <motion.path
                      d={
                        isLeft
                          ? "M 36 32 Q 18 22 0 32"
                          : "M 36 32 Q 54 22 72 32"
                      }
                      stroke="#C09B5D"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: 0.38,
                        delay: rowDelay + 0.06,
                        ease: "easeOut",
                      }}
                    />
                    {/* Hojita decorativa brotando de la rama */}
                    <motion.path
                      d={
                        isLeft
                          ? "M 20 26c-1.5-4.5 2-8.5 5.5-8.5 0 4-2.2 7.5-5.5 8.5Z"
                          : "M 52 26c1.5-4.5-2-8.5-5.5-8.5 0 4 2.2 7.5 5.5 8.5Z"
                      }
                      fill="#C09B5D"
                      fillOpacity="0.35"
                      stroke="#9B773C"
                      strokeWidth="1.1"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: rowDelay + 0.2, duration: 0.3 }}
                    />
                  </svg>
                </div>

                {/* Columna Derecha */}
                <div className="flex items-center justify-start py-4 pl-2">
                  {!isLeft && (
                    <motion.article
                      initial={{ opacity: 0, x: -22, scale: 0.94 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 22,
                        delay: rowDelay + 0.12,
                      }}
                      className="group max-w-sm text-left flex items-start justify-start gap-3.5"
                    >
                      <motion.span
                        whileHover={{ scale: 1.15, rotate: 6 }}
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C09B5D] bg-[#FBF7EB] text-[#9B773C] shadow-xs transition-colors group-hover:bg-[#C09B5D] group-hover:text-[#1B1B1B]"
                      >
                        <SubcategoryVectorGlyph
                          subgroupId={group.id}
                          className="h-5 w-5"
                        />
                      </motion.span>

                      <div className="pt-0.5">
                        <h4 className="font-serif text-xl font-medium text-[#1B1B1B] transition-colors group-hover:text-[#9B773C]">
                          {item.name}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-[#1B1B1B]/75">
                          {item.description}
                        </p>
                        {item.pairings && item.pairings.length > 0 && (
                          <p className="mt-2 inline-flex flex-wrap items-center gap-x-1.5 gap-y-1 font-ui text-[10px] uppercase tracking-[0.12em] text-[#9B773C]">
                            <Utensils className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span>{item.pairings.join(" · ")}</span>
                          </p>
                        )}
                      </div>
                    </motion.article>
                  )}
                </div>
              </div>

              {/* MOBILE (< md): Tallo lateral izquierdo con brotes hacia cada ítem */}
              <div className="grid grid-cols-[36px_1fr] items-stretch md:hidden">
                <div className="relative flex justify-center">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.3, delay: rowDelay }}
                    style={{ originY: 0 }}
                    className={`w-[2px] bg-[#C09B5D]/80 ${
                      isLast ? "h-8 self-start" : "h-full"
                    }`}
                  />
                  <svg
                    viewBox="0 0 36 56"
                    className="pointer-events-none absolute top-0 left-0 h-14 w-9 overflow-visible"
                    aria-hidden="true"
                  >
                    <circle cx="18" cy="28" r="3" fill="#C09B5D" />
                    <motion.path
                      d="M 18 28 Q 27 20 36 28"
                      stroke="#C09B5D"
                      strokeWidth="1.6"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.35, delay: rowDelay + 0.05 }}
                    />
                  </svg>
                </div>

                <motion.article
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: rowDelay + 0.08 }}
                  className="flex items-start gap-3 py-3.5 pl-1"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C09B5D] bg-[#FBF7EB] text-[#9B773C]">
                    <SubcategoryVectorGlyph
                      subgroupId={group.id}
                      className="h-4 w-4"
                    />
                  </span>
                  <div>
                    <h4 className="font-serif text-lg font-medium text-[#1B1B1B]">
                      {item.name}
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#1B1B1B]/75">
                      {item.description}
                    </p>
                    {item.pairings && item.pairings.length > 0 && (
                      <p className="mt-1.5 inline-flex flex-wrap items-center gap-1 font-ui text-[9px] uppercase tracking-[0.12em] text-[#9B773C]">
                        <Utensils className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                        <span>{item.pairings.join(" · ")}</span>
                      </p>
                    )}
                  </div>
                </motion.article>
              </div>
            </div>
          );
        })}

        {/* Raíz / base simbólica al final del tronco */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          aria-hidden="true"
          className="hidden md:flex justify-center pt-1"
        >
          <svg viewBox="0 0 120 26" className="h-6 w-28 text-[#C09B5D]">
            <path
              d="M 60 0 C 56 12 42 18 22 22 M 60 0 C 64 12 78 18 98 22 M 60 0 L 60 20"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
