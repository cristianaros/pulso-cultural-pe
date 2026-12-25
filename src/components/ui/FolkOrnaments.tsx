import React from "react";

/**
 * Cápsula editorial roja o dorada flanqueada por hojas folklóricas
 * Inspirada directamente en los encabezados de la Lámina 4 (コンセプト / プロダクト)
 */
export function SectionPill({
  children,
  tone = "red",
}: {
  children: React.ReactNode;
  tone?: "red" | "gold";
}) {
  const leafColor = tone === "gold" ? "#F7C927" : "#1F6E43";
  const berryColor = tone === "gold" ? "#E62A5A" : "#E62A5A";

  return (
    <div className="pill-heading-wrap">
      <svg width="26" height="18" viewBox="0 0 26 18" fill="none" aria-hidden="true">
        <path d="M24 14C16 14 9 10 4 3C11 3 18 6 24 14Z" fill={leafColor} />
        <path d="M22 15C15 17 8 16 2 12C8 10 15 11 22 15Z" fill={berryColor} />
      </svg>
      <span className={`pill-badge ${tone === "gold" ? "pill-badge-gold" : ""}`}>
        {children}
      </span>
      <svg
        width="26"
        height="18"
        viewBox="0 0 26 18"
        fill="none"
        aria-hidden="true"
        style={{ transform: "scaleX(-1)" }}
      >
        <path d="M24 14C16 14 9 10 4 3C11 3 18 6 24 14Z" fill={leafColor} />
        <path d="M22 15C15 17 8 16 2 12C8 10 15 11 22 15Z" fill={berryColor} />
      </svg>
    </div>
  );
}

/**
 * Cenefas textiles andinas continuas para separar bloques Crema e Índigo
 * - "zigzag": inspirada en la banda textil inferior de los bocetos 3 y 4
 * - "stepped": inspirada en la greca escalonada andina del boceto 1
 */
export function AndeanDivider({
  variant = "zigzag",
}: {
  variant?: "zigzag" | "stepped";
}) {
  if (variant === "stepped") {
    return (
      <div aria-hidden="true" style={{ width: "100%", overflow: "hidden", lineHeight: 0 }}>
        <svg
          viewBox="0 0 480 20"
          preserveAspectRatio="none"
          style={{ width: "100%", height: "18px", display: "block" }}
        >
          <defs>
            <pattern id="andean-stepped-pattern" x="0" y="0" width="96" height="20" patternUnits="userSpaceOnUse">
              <rect width="96" height="20" fill="#1A2244" />
              <rect y="0" width="96" height="3" fill="#F7C927" />
              <rect y="17" width="96" height="3" fill="#C91622" />
              {/* Escalones estilo Chakana */}
              <path d="M4 17V12H12V7H20V12H28V17Z" fill="#F7C927" />
              <path d="M28 17V12H36V7H44V12H52V17Z" fill="#C91622" />
              <path d="M52 17V12H60V7H68V12H76V17Z" fill="#1B4382" />
              <path d="M76 17V12H84V7H92V12H96V17Z" fill="#EA6A2A" />
            </pattern>
          </defs>
          <rect width="480" height="20" fill="url(#andean-stepped-pattern)" />
        </svg>
      </div>
    );
  }

  return (
    <div aria-hidden="true" style={{ width: "100%", overflow: "hidden", lineHeight: 0 }}>
      <svg
        viewBox="0 0 480 22"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "20px", display: "block" }}
      >
        <defs>
          <pattern id="andean-zigzag-pattern" x="0" y="0" width="48" height="22" patternUnits="userSpaceOnUse">
            <rect width="48" height="22" fill="#C91622" />
            <polygon points="0,22 24,2 48,22" fill="#E62A5A" />
            <polyline
              points="0,20 24,3 48,20"
              fill="none"
              stroke="#FAF2E4"
              strokeWidth="2.4"
            />
            <polyline
              points="4,22 24,7 44,22"
              fill="none"
              stroke="#F7C927"
              strokeWidth="2.2"
            />
            <polygon points="24,11 33,22 15,22" fill="#1B4382" />
            <circle cx="24" cy="17.5" r="2.2" fill="#FAF2E4" />
          </pattern>
        </defs>
        <rect width="480" height="22" fill="url(#andean-zigzag-pattern)" />
      </svg>
    </div>
  );
}

/**
 * Esquinero escalonado andino (esquinas superiores del póster 3 y lámina 4)
 */
export function SteppedCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M0 0H80V16H64V32H48V48H32V64H16V80H0V0Z" fill="#C91622" />
      <path d="M0 0H62V12H48V26H34V40H20V54H10V66H0V0Z" fill="#F7C927" />
      <path d="M0 0H42V8H30V20H18V32H8V44H0V0Z" fill="#FAF2E4" />
      <path d="M0 0H26V6H16V16H6V26H0V0Z" fill="#C91622" />
    </svg>
  );
}

/**
 * Motivos decorativos con movimiento sutil (Colibrí, Flor de Cantuta y Estrella Andina)
 */
export function HummingbirdBadge({ className = "motif-float" }: { className?: string }) {
  return (
    <svg
      width="54"
      height="48"
      viewBox="0 0 64 56"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Pico */}
      <path d="M4 22C11 19 17 19 22 20L20 23C15 22 10 22 4 22Z" fill="#1A2244" />
      {/* Ala azul cobalto */}
      <path d="M31 21C38 9 49 4 59 3C56 12 49 20 39 25Z" fill="#1B4382" />
      <path d="M34 23C42 15 51 12 60 12C56 19 48 24 39 27Z" fill="#2A62B5" />
      {/* Cuerpo carmesí y pecho dorado */}
      <path
        d="M20 20C24 16 31 17 36 22C41 27 43 34 40 38C36 41 28 37 24 31C21 27 18 23 20 20Z"
        fill="#C91622"
      />
      <path d="M27 23C33 23 39 28 40 36C35 36 30 32 27 23Z" fill="#F7C927" />
      {/* Cola fucsia y cobalto */}
      <path d="M38 35C44 40 50 47 53 53C46 50 41 44 36 38Z" fill="#1B4382" />
      <path d="M40 34C47 38 53 43 58 49C51 47 45 42 39 36Z" fill="#E62A5A" />
      {/* Ojo */}
      <circle cx="24.5" cy="21.5" r="1.7" fill="#1A2244" />
    </svg>
  );
}

export function FolkFlowerMotif({
  size = 34,
  className = "motif-float-slow",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(20,20)">
        <ellipse cx="0" cy="-11" rx="5" ry="8" fill="#E62A5A" />
        <ellipse cx="0" cy="11" rx="5" ry="8" fill="#E62A5A" />
        <ellipse cx="-11" cy="0" rx="8" ry="5" fill="#E62A5A" />
        <ellipse cx="11" cy="0" rx="8" ry="5" fill="#E62A5A" />
        <ellipse cx="-8" cy="-8" rx="5" ry="7" transform="rotate(-45 -8 -8)" fill="#C91622" />
        <ellipse cx="8" cy="-8" rx="5" ry="7" transform="rotate(45 8 -8)" fill="#C91622" />
        <ellipse cx="-8" cy="8" rx="5" ry="7" transform="rotate(45 -8 8)" fill="#C91622" />
        <ellipse cx="8" cy="8" rx="5" ry="7" transform="rotate(-45 8 8)" fill="#C91622" />
        <circle cx="0" cy="0" r="5.5" fill="#F7C927" />
      </g>
    </svg>
  );
}

export function AndeanStarMotif({
  size = 24,
  className = "motif-star",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 1L17.2 10.8L27 14L17.2 17.2L14 27L10.8 17.2L1 14L10.8 10.8L14 1Z"
        fill="#F7C927"
      />
    </svg>
  );
}
