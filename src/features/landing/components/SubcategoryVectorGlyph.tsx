interface SubcategoryVectorGlyphProps {
  subgroupId: string;
  className?: string;
}

/**
 * Vectores botánicos y artesanales de trazo orgánico (estilo isologo Huertana)
 * para representar cada subcategoría de producto.
 */
export function SubcategoryVectorGlyph({
  subgroupId,
  className = "h-7 w-7",
}: SubcategoryVectorGlyphProps) {
  switch (subgroupId) {
    case "aceitunas":
      // Rama de olivo con aceitunas Arauco
      return (
        <svg
          viewBox="0 0 32 32"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 24C10 18 17 12 26 7" />
          <path d="M12 16c-3-1.2-5.2-3.3-5.8-6 2.8-.4 5.3 1.2 6.3 4" />
          <path d="M19 11c-.8-3 .4-5.7 2.8-7.2 1.2 2.4.7 5.2-1.4 7" />
          <ellipse cx="14.5" cy="21.5" rx="3" ry="4.1" transform="rotate(-22 14.5 21.5)" />
          <ellipse cx="22.8" cy="16.5" rx="2.7" ry="3.7" transform="rotate(15 22.8 16.5)" />
          <path d="M13.5 17.5 13 15.5" />
          <path d="M22.2 12.8 21.6 10" />
        </svg>
      );

    case "legumbres":
      // Vaina de legumbres con granos
      return (
        <svg
          viewBox="0 0 32 32"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 22C7.5 13 14.5 7 25.5 6.5c.8 10.5-5.2 18.2-14.8 19.5-2.2.3-4.1-1.3-4.7-4Z" />
          <path d="M25.5 6.5 27.5 4.5" />
          <circle cx="12.5" cy="20" r="2.2" />
          <circle cx="16.8" cy="15.7" r="2.2" />
          <circle cx="21" cy="11.5" r="2" />
        </svg>
      );

    case "vegetales":
      // Alcaucil / hortaliza de estación en hojas
      return (
        <svg
          viewBox="0 0 32 32"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 27v-4" />
          <path d="M16 23c-5.5 0-8.5-3.8-8.5-8.5 0-3.2 2.2-6 4.8-7.4" />
          <path d="M16 23c5.5 0 8.5-3.8 8.5-8.5 0-3.2-2.2-6-4.8-7.4" />
          <path d="M16 22.5c-3-2.5-4.5-6-4.5-9.5 0-3.4 2.2-6.2 4.5-7.5 2.3 1.3 4.5 4.1 4.5 7.5 0 3.5-1.5 7-4.5 9.5Z" />
          <path d="M11.5 14.5c1.5.7 3 1 4.5 1s3-.3 4.5-1" />
        </svg>
      );

    case "creaciones-especiales":
      // Frasco de autor con hoja aromática
      return (
        <svg
          viewBox="0 0 32 32"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="9" y="5.5" width="14" height="3.5" rx="1.2" />
          <path d="M10.5 9h11l1.5 3.5V24a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 9 24V12.5L10.5 9Z" />
          <path d="M16 21.5c0-3.2 2.2-5.4 5-5.5-.2 3-2.2 5.3-5 5.5Z" />
          <path d="M16 21.5v-3.5" />
          <path d="M16 19.5c-2.2-.3-3.8-1.7-4-3.7 2-.1 3.7 1.3 4 3.7Z" />
        </svg>
      );

    case "esenciales-cocina":
      // Tomate fresco con cáliz en rama
      return (
        <svg
          viewBox="0 0 32 32"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 9.5c-5.4 0-9.5 3.7-9.5 8.8S10.6 26.5 16 26.5s9.5-3.4 9.5-8.2-4.1-8.8-9.5-8.8Z" />
          <path d="M16 9.5V5.5" />
          <path d="M16 9.5c-1.8-1.5-4-1.8-5.5-1 1.5 1.3 3.4 1.6 5.5 1Z" />
          <path d="M16 9.5c1.8-1.5 4-1.8 5.5-1-1.5 1.3-3.4 1.6-5.5 1Z" />
          <path d="M11 16.5c0-1.8 1.2-3.2 2.8-3.8" />
        </svg>
      );

    case "frutas-carozo":
      // Durazno / Damasco con hoja
      return (
        <svg
          viewBox="0 0 32 32"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 10.5c-1.8-1-4.8-1-6.8 1.2-2.2 2.5-2.4 7 .4 10.7 1.8 2.4 4.3 4.1 6.4 4.1s4.6-1.7 6.4-4.1c2.8-3.7 2.6-8.2.4-10.7-2-2.2-5-2.2-6.8-1.2Z" />
          <path d="M16 10.5c-.6 3-.6 6 0 9" />
          <path d="M16 10.5V6.5" />
          <path d="M16 7.5c2.2-2 4.8-2.2 6.5-1.2-1 2.2-3.5 3-6.5 1.2Z" />
        </svg>
      );

    case "frutas-pepita":
      // Pera / fruta de pepita
      return (
        <svg
          viewBox="0 0 32 32"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 9.5c-2.3 0-3.8 1.7-4.3 4.2-.4 2-1.9 3.6-2.8 5.5-1 2.3-.2 5.3 2 6.5 1.6.9 3.4 1.1 5.1 1.1s3.5-.2 5.1-1.1c2.2-1.2 3-4.2 2-6.5-.9-1.9-2.4-3.5-2.8-5.5-.5-2.5-2-4.2-4.3-4.2Z" />
          <path d="M16 9.5V5.5" />
          <path d="M16 6.8c2-1.6 4.4-1.8 5.8-1-1 1.8-3.1 2.5-5.8 1Z" />
        </svg>
      );

    case "frutos-rojos":
      // Frutilla / frutos rojos
      return (
        <svg
          viewBox="0 0 32 32"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 10.5c-4.8 0-7.5 3-7 7.2.5 4.1 4.2 8.8 7 8.8s6.5-4.7 7-8.8c.5-4.2-2.2-7.2-7-7.2Z" />
          <path d="M16 10.5V6.5" />
          <path d="M11 9.5c1.7 1.3 3.4 1.5 5 1 1.6.5 3.3.3 5-1" />
          <circle cx="13.5" cy="15.5" r="0.6" fill="currentColor" />
          <circle cx="18.5" cy="15.5" r="0.6" fill="currentColor" />
          <circle cx="16" cy="19" r="0.6" fill="currentColor" />
          <circle cx="14" cy="22" r="0.6" fill="currentColor" />
          <circle cx="18" cy="22" r="0.6" fill="currentColor" />
        </svg>
      );

    case "especialidades-regionales":
      // Racimo de uvas mendocino
      return (
        <svg
          viewBox="0 0 32 32"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 6.5V10" />
          <path d="M16 7.5c2.2-1.5 4.4-1.5 5.8-.5-1.2 1.6-3.2 2-5.8.5Z" />
          <circle cx="12" cy="13.5" r="2.6" />
          <circle cx="16.5" cy="13" r="2.6" />
          <circle cx="20.5" cy="14" r="2.5" />
          <circle cx="13.8" cy="18.5" r="2.6" />
          <circle cx="18.5" cy="18.8" r="2.6" />
          <circle cx="16" cy="23.5" r="2.5" />
        </svg>
      );

    case "regalos":
    default:
      // Caja de regalo artesanal con frasco
      return (
        <svg
          viewBox="0 0 32 32"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="6" y="12" width="20" height="4" rx="1" />
          <path d="M8 16v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9" />
          <path d="M16 12v15" />
          <path d="M16 12c-1.8-3-5.2-3.5-6-1.5-.6 1.5 2.2 2 6 1.5Z" />
          <path d="M16 12c1.8-3 5.2-3.5 6-1.5.6 1.5-2.2 2-6 1.5Z" />
        </svg>
      );
  }
}
