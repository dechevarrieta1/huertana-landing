import {
  BROCHURE_ARTISAN_WHISK_BOWL_PATHS,
  BROCHURE_CONTACT_INSTAGRAM_PATHS,
  BROCHURE_CONTACT_MAIL_PATHS,
  BROCHURE_CONTACT_PIN_PATHS,
  BROCHURE_CONTACT_WHATSAPP_PATHS,
  BROCHURE_GLUTEN_FREE_BADGE_PATHS,
  BROCHURE_MEDALLION_PATHS,
  BROCHURE_NO_PRESERVATIVES_FLASK_PATHS,
  BROCHURE_NO_PRESERVATIVES_SLASH_PATHS,
  BROCHURE_PLANT_PATHS,
} from "../data/brochureIcons.data";
import type { BrochureIconKind } from "../types/huertana.types";

interface BrochureSvgGlyphProps {
  kind: BrochureIconKind;
  className?: string;
  /** Color de la barra de tachado para "no-preservatives" (en medallón dorado suele ser #1B1B1B) */
  slashColor?: string;
}

/**
 * Iconografía vectorial oficial del brochure de Huertana.
 * Todos los símbolos escalan sobre viewBox="0 0 100 100" para mantener proporciones idénticas al impreso.
 */
export function BrochureSvgGlyph({
  kind,
  className = "h-5 w-5",
  slashColor = "#1B1B1B",
}: BrochureSvgGlyphProps) {
  switch (kind) {
    case "plant-based":
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {BROCHURE_PLANT_PATHS.map((d, idx) => (
            <path key={idx} d={d} fill="currentColor" />
          ))}
        </svg>
      );

    case "gluten-free":
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {BROCHURE_GLUTEN_FREE_BADGE_PATHS.map((d, idx) => (
            <path key={idx} d={d} fill="currentColor" />
          ))}
        </svg>
      );

    case "no-preservatives":
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {BROCHURE_NO_PRESERVATIVES_FLASK_PATHS.map((d, idx) => (
            <path key={`flask-${idx}`} d={d} fill="currentColor" />
          ))}
          {BROCHURE_NO_PRESERVATIVES_SLASH_PATHS.map((d, idx) => (
            <path key={`slash-${idx}`} d={d} fill={slashColor} />
          ))}
        </svg>
      );

    case "artisan-craft":
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {BROCHURE_ARTISAN_WHISK_BOWL_PATHS.map((d, idx) => (
            <path key={idx} d={d} fill="currentColor" />
          ))}
        </svg>
      );

    case "mendoza-fruit":
      // Tomate + frutilla de trazo fino orgánico (Identidad Mendocina / Ingredientes del brochure)
      return (
        <svg
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Tomate en primer plano */}
          <path d="M38 41c-12 0-21 8.5-21 20.5S26 81 38 81s21-7.5 21-19.5S50 41 38 41Z" />
          <path d="M38 41v-7" />
          <path d="M38 41c-4.5-3.5-9.5-4-13-2 3.5 3 8 3.5 13 2Z" />
          <path d="M38 41c4.5-3.5 9.5-4 13-2-3.5 3-8 3.5-13 2Z" />
          {/* Frutilla detrás a la derecha */}
          <path d="M51 36c3-4.5 8-7 13.5-7 9.5 0 17.5 7 16.5 17-1 10.5-9.5 22-17.5 23.5-2 .4-4 0-5.8-.9" />
          <path d="M56 29c2.5-3.5 5.5-5.5 8.5-7.5" />
          <path d="M54 27l5 4 5-5 4 5 6-3" />
          <circle cx="66" cy="43" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="72" cy="50" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="64" cy="54" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="68" cy="61" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );

    case "star-quality":
      // Estrella orgánica de trazo fino del brochure
      return (
        <svg
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="50 15 60.5 37.5 85 40.8 67 58 71.5 82.5 50 70.5 28.5 82.5 33 58 15 40.8 39.5 37.5 50 15" />
        </svg>
      );

    case "community-group":
      // Grupo de 3 personas de trazo fino del brochure ("Complemento ideal")
      return (
        <svg
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="50" cy="36" r="10.5" />
          <path d="M31 73c0-10.5 8.5-18 19-18s19 7.5 19 18" />
          <circle cx="29" cy="40" r="8" />
          <path d="M16 70c0-7.5 5.5-13 13-13 2.3 0 4.5.5 6.4 1.5" />
          <circle cx="71" cy="40" r="8" />
          <path d="M84 70c0-7.5-5.5-13-13-13-2.3 0-4.5.5-6.4 1.5" />
        </svg>
      );

    case "aove":
      return (
        <svg
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M50 14C50 14 27 41 27 59a23 23 0 0 0 46 0c0-18-23-45-23-45Z" />
          <path d="M41 64a10.5 10.5 0 0 0 10.5 8.5" />
        </svg>
      );

    case "gift-share":
      return (
        <svg
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="4.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="16" y="36" width="68" height="15" rx="4" />
          <path d="M50 36v48" />
          <path d="M77 51v26a7 7 0 0 1-7 7H30a7 7 0 0 1-7-7V51" />
          <path d="M32 36a9.5 9.5 0 0 1 0-19c11 0 18 19 18 19" />
          <path d="M68 36a9.5 9.5 0 0 0 0-19c-11 0-18 19-18 19" />
        </svg>
      );
  }
}

interface BrochureMedallionProps {
  kind: BrochureIconKind;
  variant?: number;
  sizeClass?: string;
  iconClass?: string;
  bgColor?: string;
  fgColor?: string;
}

/**
 * Medallón orgánico Pantone 465 (#C09B5D) oficial del brochure con su ícono en crema.
 */
export function BrochureMedallion({
  kind,
  variant = 0,
  sizeClass = "h-12 w-12",
  iconClass = "h-7 w-7",
  bgColor = "#C09B5D",
  fgColor = "#FBF7EB",
}: BrochureMedallionProps) {
  const medallionPath =
    BROCHURE_MEDALLION_PATHS[variant % BROCHURE_MEDALLION_PATHS.length] ??
    BROCHURE_MEDALLION_PATHS[0];

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${sizeClass}`}
      style={{ color: fgColor }}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full drop-shadow-[0_4px_10px_rgba(192,155,93,0.3)]"
        aria-hidden="true"
      >
        <path d={medallionPath} fill={bgColor} />
      </svg>
      <BrochureSvgGlyph
        kind={kind}
        className={`relative z-10 ${iconClass}`}
        slashColor="#1B1B1B"
      />
    </span>
  );
}

export type BrochureContactKind = "mail" | "pin" | "whatsapp" | "instagram";

const CONTACT_PATHS_MAP: Record<BrochureContactKind, readonly string[]> = {
  mail: BROCHURE_CONTACT_MAIL_PATHS,
  pin: BROCHURE_CONTACT_PIN_PATHS,
  whatsapp: BROCHURE_CONTACT_WHATSAPP_PATHS,
  instagram: BROCHURE_CONTACT_INSTAGRAM_PATHS,
};

export function BrochureContactIcon({
  kind,
  className = "h-7 w-7",
}: {
  kind: BrochureContactKind;
  className?: string;
}) {
  const paths = CONTACT_PATHS_MAP[kind];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {paths.map((d, idx) => (
        <path key={idx} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}
