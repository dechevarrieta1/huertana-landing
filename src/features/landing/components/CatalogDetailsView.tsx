"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink } from "lucide-react";
import type {
  CatalogSubgroup,
  CategoryItem,
  JamProcessStep,
} from "../types/huertana.types";
import { BrochureSvgGlyph } from "./BrochureAnimatedIcons";
import { SubcategoryVectorGlyph } from "./SubcategoryVectorGlyph";
import { BotanicalTreeBranch } from "./BotanicalTreeBranch";

interface CatalogDetailsViewProps {
  category: CategoryItem;
  subgroups: CatalogSubgroup[];
  jamProcess?: JamProcessStep[];
  aoveHighlight?: {
    badge: string;
    title: string;
    description: string;
  };
}

export function CatalogDetailsView({
  category,
  subgroups,
  jamProcess,
  aoveHighlight,
}: CatalogDetailsViewProps) {
  const [activeGroupId, setActiveGroupId] = useState<string>(
    subgroups[0]?.id ?? "all"
  );

  const visibleGroups =
    activeGroupId === "all"
      ? subgroups
      : subgroups.filter((g) => g.id === activeGroupId);

  const activeSubgroup =
    subgroups.find((g) => g.id === activeGroupId) ?? subgroups[0];

  return (
    <div className="space-y-8">
      {/* Sello destacado de AOVE para Delicatessen Saladas */}
      {category.id === "salados" && aoveHighlight && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-[#C09B5D]/80 bg-gradient-to-r from-[#FFFDF8] via-[#FBF7EB] to-[#FFFDF8] p-5 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <motion.span
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C09B5D] text-[#FFFDF8] shadow-[0_6px_16px_rgba(192,155,93,0.35)]"
            >
              <BrochureSvgGlyph kind="aove" className="h-5 w-5" />
            </motion.span>
            <div>
              <span className="font-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[#9B773C]">
                {aoveHighlight.badge}
              </span>
              <p className="mt-0.5 font-serif text-lg font-medium text-[#1B1B1B]">
                {aoveHighlight.title}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-[#1B1B1B]/80">
                {aoveHighlight.description}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Proceso HUERTANA para Mermeladas de Autor */}
      {category.id === "dulces" && jamProcess && jamProcess.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="rounded-2xl border border-[#CCBFA4] bg-[#FFFDF8] p-5 sm:p-6 shadow-xs"
        >
          <span className="font-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[#9B773C]">
            El proceso HUERTANA · 65% fruta y 35% azúcar
          </span>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {jamProcess.map((step, idx) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                whileHover={{ y: -2 }}
                className="rounded-xl border border-[#CCBFA4]/70 bg-[#FBF7EB] p-4 transition-colors hover:border-[#C09B5D]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C09B5D] font-ui text-[10px] font-bold text-[#1B1B1B]">
                    0{idx + 1}
                  </span>
                  <h4 className="font-serif text-base font-medium text-[#1B1B1B]">
                    {step.label}
                  </h4>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#1B1B1B]/80">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Diagrama Botánico Unificado: Isologo -> Vectores de subcategoría -> Árbol de productos */}
      <div className="relative overflow-hidden rounded-3xl border border-[#CCBFA4]/80 bg-[#FFFDF8] px-5 py-8 sm:px-10 sm:py-10 shadow-xs">
        <div className="flex flex-col items-center text-center">
          <span className="font-ui text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B773C]">
            Del origen a cada frasco · {category.title}
          </span>

          {/* Isologo central de Huertana */}
          <div className="relative mt-4 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
              className="absolute -inset-3 rounded-full border border-dashed border-[#C09B5D]/55"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: [1, 1.03, 1], opacity: 1 }}
              transition={{
                opacity: { duration: 0.45 },
                scale: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#CCBFA4] bg-[#FBF7EB] p-3 shadow-[0_10px_28px_rgba(192,155,93,0.18)]"
            >
              <Image
                src="/images/huertana-isologo.png"
                alt="Isologo artesanal de Huertana"
                width={600}
                height={800}
                className="h-full w-auto object-contain"
              />
            </motion.div>
          </div>

          {/* Tallo SVG ramificado hacia los vectores de subcategoría */}
          <div
            aria-hidden="true"
            className="relative w-full max-w-2xl h-10 overflow-visible"
          >
            <svg
              viewBox="0 0 400 48"
              className="h-full w-full overflow-visible"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M 200 0 L 200 22"
                stroke="#C09B5D"
                strokeWidth="1.75"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
              {subgroups.length > 1 && (
                <>
                  <motion.path
                    d="M 200 20 Q 120 22 65 46"
                    stroke="#C09B5D"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
                  />
                  <motion.path
                    d="M 200 20 Q 280 22 335 46"
                    stroke="#C09B5D"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
                  />
                </>
              )}
              <motion.path
                d="M 200 20 L 200 46"
                stroke="#C09B5D"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
              />
            </svg>
          </div>

          {/* Nodos vectoriales de cada subcategoría */}
          <div
            role="tablist"
            aria-label={`Subcategorías de ${category.title}`}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            {subgroups.map((group) => {
              const isSelected = activeGroupId === group.id;
              return (
                <motion.button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGroupId(group.id)}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative flex items-center gap-3 rounded-full border px-4 py-2 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#C09B5D] bg-[#FBF7EB] shadow-[0_10px_24px_rgba(192,155,93,0.2)]"
                      : "border-[#CCBFA4]/80 bg-[#FFFDF8] hover:border-[#C09B5D]/70"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-vector-ring"
                      transition={{ type: "spring", stiffness: 320, damping: 26 }}
                      className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#C09B5D]/60"
                    />
                  )}

                  <motion.span
                    animate={
                      isSelected
                        ? { scale: [1, 1.12, 1], rotate: [0, -5, 5, 0] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.55 }}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isSelected
                        ? "bg-[#C09B5D] text-[#1B1B1B]"
                        : "bg-[#F3ECE0] text-[#9B773C]"
                    }`}
                  >
                    <SubcategoryVectorGlyph
                      subgroupId={group.id}
                      className="h-5.5 w-5.5"
                    />
                  </motion.span>

                  <div className="pr-1">
                    <span className="block font-serif text-sm sm:text-base font-medium text-[#1B1B1B] leading-tight">
                      {group.title.replace(/ · .*$/, "")}
                    </span>
                    <span className="block font-ui text-[9px] font-medium uppercase tracking-wider text-[#9B773C]">
                      {group.items.length}{" "}
                      {group.items.length === 1 ? "variedad" : "variedades"}
                    </span>
                  </div>
                </motion.button>
              );
            })}

            {subgroups.length > 1 && (
              <button
                type="button"
                role="tab"
                aria-selected={activeGroupId === "all"}
                onClick={() => setActiveGroupId("all")}
                className={`rounded-full border px-4 py-2 font-ui text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  activeGroupId === "all"
                    ? "border-[#1B1B1B] bg-[#1B1B1B] text-[#FBF7EB]"
                    : "border-[#CCBFA4] bg-[#FBF7EB] text-[#9B773C] hover:border-[#C09B5D]"
                }`}
              >
                Ver todas
              </button>
            )}
          </div>

          {/* Tallo conector hacia el árbol de productos */}
          <div
            aria-hidden="true"
            className="relative mt-4 flex h-9 flex-col items-center justify-center"
          >
            <motion.div
              key={`stem-${activeGroupId}`}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="h-full w-[2px] origin-top bg-[#C09B5D]/80"
            />
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={`${activeGroupId}-dot-${dot}`}
                initial={{ y: -12, opacity: 0, scale: 0.5 }}
                animate={{
                  y: 16,
                  opacity: [0, 1, 0],
                  scale: [0.6, 1.1, 0.5],
                  x: (dot - 1) * 14,
                }}
                transition={{
                  duration: 0.7,
                  delay: dot * 0.08,
                  ease: "easeOut",
                }}
                className="absolute top-1 h-2 w-2 rounded-full bg-[#C09B5D]"
              />
            ))}
          </div>

          {activeSubgroup && activeGroupId !== "all" && (
            <p className="mb-4 font-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[#9B773C]">
              Árbol de variedades · {activeSubgroup.title.replace(/ · .*$/, "")}
            </p>
          )}
        </div>

        {/* Árbol botánico animado de ítems */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroupId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="mt-2 space-y-10"
          >
            {visibleGroups.map((group) => (
              <BotanicalTreeBranch
                key={group.id}
                group={group}
                showHeader={true}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* CTA a la tienda oficial */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#CCBFA4] bg-[#FFFDF8] p-5">
        <div>
          <p className="font-serif text-lg text-[#1B1B1B]">{category.title}</p>
          <p className="text-xs sm:text-sm text-[#1B1B1B]/75">
            Conocé presentaciones, precios y stock en nuestra tienda oficial.
          </p>
        </div>
        <a
          href={category.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C09B5D] px-5 py-2.5 font-ui text-xs font-bold uppercase tracking-[0.1em] text-[#1B1B1B] shadow-xs transition-colors hover:bg-[#AD874A]"
        >
          Ver {category.title} en Tiendanube
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
