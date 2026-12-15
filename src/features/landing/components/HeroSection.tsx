"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HUERTANA_BRAND, HUERTANA_ESSENCE } from "../data/huertana.data";
import { BrochureMedallion, BrochureSvgGlyph } from "./BrochureIcons";
import type { BrochureIconKind } from "../types/huertana.types";

const HERO_PHOTOS = [
  {
    src: "/images/hero-picada-huertana.webp",
    alt: "Picada al aire libre con frascos de delicatessen Huertana, quesos, focaccia, pan artesanal y copas de vino",
    objectPosition: "object-[50%_58%]",
    badge: "Delicatessen Saladas · Con AOVE",
    caption: "Pastas de aceitunas Arauco, legumbres y vegetales de estación.",
  },
  {
    src: "/images/hero-mesa-huertana.webp",
    alt: "Degustación de pastas artesanales Huertana sobre mesa de madera junto a una botella de Malbec y copa grabada",
    objectPosition: "object-[50%_68%]",
    badge: "Producción Visible · Maipú",
    caption: "Transparencia en cada etapa y recetas tradicionales de familia.",
  },
  {
    src: "/images/about-elaboracion.webp",
    alt: "Mano sirviendo mermelada artesanal Huertana desde frasco de vidrio hacia un pocillo de cerámica",
    objectPosition: "object-[50%_30%]",
    badge: "Mermeladas de Autor · Fruta de Estación",
    caption: "Cocción lenta y paciente sin espesantes ni conservantes químicos.",
  },
  {
    src: "/images/hero-delicatessen-mesa.webp",
    alt: "Mesa al sol con frascos Huertana de Cremolacha, Zanajioli, Pasta de Poroto Negro y Alcaucila junto a copa de vino tinto, quesos y grissines",
    objectPosition: "object-[50%_55%]",
    badge: "Delicatessen · Mesa Compartida",
    caption: "Cremolacha, Zanajioli, Poroto Negro y Alcaucila con AOVE.",
  },
  {
    src: "/images/hero-esparraguera.webp",
    alt: "Frasco de Esparraguera Huertana 100% vegetal sobre tabla de madera junto a espárragos frescos atados",
    objectPosition: "object-[50%_52%]",
    badge: "Vegetales de Estación",
    caption: "Esparraguera 100% vegetal, elaborada con espárragos seleccionados.",
  },
  {
    src: "/images/hero-packs-huertana.webp",
    alt: "Caja de madera abierta Packs y Regalos Huertana con frascos de Mermelada de Alcayota, Calabazeta y Cremolacha",
    objectPosition: "object-[50%_60%]",
    badge: "Packs y Regalos de Autor",
    caption: "Cajas de madera degustación para regalar sabores genuinos.",
  },
] as const;

const ESSENCE_ICON_MAP: Record<
  "ingredients" | "gluten-free" | "plant-based",
  BrochureIconKind
> = {
  ingredients: "mendoza-fruit",
  "gluten-free": "gluten-free",
  "plant-based": "plant-based",
};

export function HeroSection() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const currentPhoto = HERO_PHOTOS[activePhotoIndex] ?? HERO_PHOTOS[0];

  useEffect(() => {
    const timer = setInterval(() => {
      setActivePhotoIndex((prev) => (prev + 1) % HERO_PHOTOS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#FBF7EB] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Columna Principal: Portada + Nuestra Esencia */}
          <div className="flex flex-col items-start lg:col-span-7">
            <span className="inline-flex items-start sm:items-center gap-2 rounded-2xl sm:rounded-full border border-[#CCBFA4] bg-[#FFFDF8] px-3.5 py-1.5 sm:py-1 font-ui text-[10px] sm:text-[11px] font-medium uppercase leading-snug tracking-[0.16em] sm:tracking-[0.18em] text-[#9B773C]">
              <span
                className="mt-1 sm:mt-0 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C09B5D]"
                aria-hidden="true"
              />
              <span>{HUERTANA_ESSENCE.originBadge}</span>
            </span>

            <h1
              id="hero-heading"
              className="mt-4 font-serif text-3xl leading-[1.12] font-normal tracking-tight text-[#1B1B1B] sm:text-5xl lg:text-[3.45rem]"
            >
              {HUERTANA_ESSENCE.slogan}
            </h1>

            <div
              className="mt-4 sm:mt-5 h-[2px] w-16 sm:w-20 bg-[#C09B5D]"
              aria-hidden="true"
            />

            <div className="mt-4 sm:mt-5 max-w-2xl">
              <span className="font-ui text-[10px] font-bold uppercase tracking-[0.18em] text-[#9B773C]">
                {HUERTANA_ESSENCE.eyebrow}
              </span>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1B1B1B]/85 sm:text-base sm:leading-7 font-light">
                {HUERTANA_ESSENCE.description}
              </p>
            </div>

            {/* 3 íconos clave de esencia con medallones orgánicos del brochure */}
            <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
              {HUERTANA_ESSENCE.attributes.map((attr, idx) => (
                <div
                  key={attr.id}
                  className="rounded-xl border border-[#CCBFA4]/80 bg-[#FFFDF8] p-3.5 flex items-start gap-3"
                >
                  <BrochureMedallion
                    kind={ESSENCE_ICON_MAP[attr.icon]}
                    variant={idx}
                    sizeClass="h-10 w-10"
                    iconClass="h-6 w-6"
                  />
                  <div className="min-w-0">
                    <h2 className="font-serif text-sm font-medium text-[#1B1B1B] leading-snug">
                      {attr.title}
                    </h2>
                    <p className="mt-0.5 text-xs leading-snug text-[#1B1B1B]/75">
                      {attr.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Espacio visual destacado para AOVE */}
            <div className="relative mt-4 w-full overflow-hidden rounded-2xl border border-[#C09B5D]/70 bg-[#FFFDF8] p-4 shadow-xs flex flex-col sm:flex-row sm:items-center gap-3.5">
              <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C09B5D] text-[#FFFDF8] shadow-xs">
                <BrochureSvgGlyph kind="aove" className="h-6 w-6" />
              </span>
              <div className="relative z-10 flex-1 min-w-0">
                <span className="block font-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[#9B773C]">
                  {HUERTANA_ESSENCE.aoveHighlight.badge}
                </span>
                <p className="mt-0.5 font-serif text-base font-medium text-[#1B1B1B]">
                  {HUERTANA_ESSENCE.aoveHighlight.title}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-[#1B1B1B]/80">
                  {HUERTANA_ESSENCE.aoveHighlight.description}
                </p>
              </div>
              <Image
                src="/images/olivo-aove.png"
                alt=""
                width={1200}
                height={1200}
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -bottom-4 h-24 w-24 object-contain opacity-30 sm:static sm:h-16 sm:w-16 sm:shrink-0 sm:opacity-80"
              />
            </div>
          </div>

          {/* Columna Derecha: Showcase Fotográfico */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="rounded-2xl border border-[#CCBFA4] bg-[#FFFDF8] p-3.5 sm:p-4 shadow-sm">
                <div className="relative w-full aspect-[4/4.3] overflow-hidden rounded-xl border border-[#CCBFA4]/60 bg-[#F3ECE0]">
                  {HERO_PHOTOS.map((photo, idx) => {
                    const isActive = idx === activePhotoIndex;
                    return (
                      <motion.div
                        key={photo.src}
                        initial={false}
                        animate={{ opacity: isActive ? 1 : 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        aria-hidden={!isActive}
                        className="absolute inset-0"
                      >
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          priority={idx === 0}
                          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 420px, 92vw"
                          className={`object-cover ${photo.objectPosition}`}
                        />
                      </motion.div>
                    );
                  })}

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B1B1B]/85 via-[#1B1B1B]/45 to-transparent p-4 pt-12">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentPhoto.src}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="font-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[#C09B5D]">
                          {currentPhoto.badge}
                        </p>
                        <p className="mt-0.5 font-serif text-sm text-[#FBF7EB]">
                          {currentPhoto.caption}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Pie institucional respetando el Manual de Marca */}
                <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-[#CCBFA4]/50 pt-3">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src="/images/huertana-isologo.png"
                      alt="Isotipo oficial de Huertana"
                      width={600}
                      height={800}
                      className="h-8 w-auto object-contain shrink-0"
                    />
                    <div className="leading-tight">
                      <span className="block font-serif text-sm text-[#1B1B1B]">
                        HUERTANA<sup className="text-[8px]">®</sup>
                      </span>
                      <span className="block font-ui text-[9px] uppercase tracking-[0.18em] text-[#9B773C]">
                        {HUERTANA_BRAND.claim}
                      </span>
                    </div>
                  </div>

                  <span className="font-ui text-[10px] font-medium uppercase tracking-[0.14em] text-[#1B1B1B]/70 text-right">
                    Maipú · Mendoza
                  </span>
                </div>
              </div>

              {/* Indicadores */}
              <div
                className="mt-3 flex items-center justify-center gap-2"
                aria-label="Seleccionar fotografía de portada"
              >
                {HERO_PHOTOS.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={photo.badge}
                    aria-pressed={idx === activePhotoIndex}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activePhotoIndex
                        ? "w-6 bg-[#C09B5D]"
                        : "w-2 bg-[#CCBFA4] hover:bg-[#C09B5D]/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
