import { useId } from "react";

interface BrandLogoProps {
  /** Force dark/hero palette (e.g. when Nav sits over the dark Hero) */
  onDark?: boolean;
  /** Size class for the emblem container */
  sizeClassName?: string;
}

export function BrandLogo({
  onDark = false,
  sizeClassName = "w-10 h-10",
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, "");
  const goldId = `be-gold-${uid}`;
  const goldDarkId = `be-gold-dark-${uid}`;
  const bgDarkId = `be-bg-dark-${uid}`;

  return (
    <div
      className={`relative ${sizeClassName} shrink-0 flex items-center justify-center select-none`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_2px_10px_rgba(245,158,11,0.22)]"
      >
        <defs>
          {/* Radiant Gold (Dark Mode / Over Hero) */}
          <linearGradient id={goldId} x1="10%" y1="5%" x2="90%" y2="95%">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="28%" stopColor="#fde047" />
            <stop offset="65%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          {/* Burnished Bronze-Gold (Light Mode) */}
          <linearGradient id={goldDarkId} x1="10%" y1="5%" x2="90%" y2="95%">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="45%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          {/* Obsidian Emblem Fill */}
          <linearGradient id={bgDarkId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#141926" />
            <stop offset="100%" stopColor="#080a10" />
          </linearGradient>
        </defs>

        {/* Outer Chamfered Royal Octagon Shield */}
        <path
          d="M19 3.5 H45 L60.5 19 V45 L45 60.5 H19 L3.5 45 V19 Z"
          fill={onDark ? `url(#${bgDarkId})` : undefined}
          className={
            onDark
              ? undefined
              : "fill-[#fcf8ef] dark:fill-[#0c1018] transition-colors duration-300"
          }
          stroke={onDark ? `url(#${goldId})` : `url(#${goldDarkId})`}
          strokeWidth="2.1"
        />
        {!onDark && (
          <path
            d="M19 3.5 H45 L60.5 19 V45 L45 60.5 H19 L3.5 45 V19 Z"
            fill="none"
            stroke={`url(#${goldId})`}
            strokeWidth="2.1"
            className="hidden dark:block"
          />
        )}

        {/* Inner Architectural Hairline Frame */}
        <path
          d="M21 7.5 H43 L56.5 21 V43 L43 56.5 H21 L7.5 43 V21 Z"
          stroke={onDark ? `url(#${goldId})` : `url(#${goldDarkId})`}
          strokeWidth="0.85"
          strokeOpacity="0.48"
          className={onDark ? undefined : "dark:hidden"}
        />
        {!onDark && (
          <path
            d="M21 7.5 H43 L56.5 21 V43 L43 56.5 H21 L7.5 43 V21 Z"
            stroke={`url(#${goldId})`}
            strokeWidth="0.85"
            strokeOpacity="0.48"
            className="hidden dark:block"
          />
        )}

        {/* Top & Bottom Apex Pyramid Diamonds */}
        <g
          fill={onDark ? `url(#${goldId})` : `url(#${goldDarkId})`}
          opacity="0.85"
          className={onDark ? undefined : "dark:hidden"}
        >
          <path d="M32 9.2 L34.6 11.8 L32 14.4 L29.4 11.8 Z" />
          <path d="M32 49.6 L34.6 52.2 L32 54.8 L29.4 52.2 Z" />
        </g>
        {!onDark && (
          <g fill={`url(#${goldId})`} opacity="0.85" className="hidden dark:block">
            <path d="M32 9.2 L34.6 11.8 L32 14.4 L29.4 11.8 Z" />
            <path d="M32 49.6 L34.6 52.2 L32 54.8 L29.4 52.2 Z" />
          </g>
        )}

        {/* Bespoke Geometric Monogram: B & E */}
        <g transform="translate(0, 0.75)">
          {/* Letter B (Sculpted Architectural Serif) */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 20 H25.2 C28.6 20 30.8 22 30.8 25.2 C30.8 27.6 29.5 29.3 27.4 30.2 C30.1 31 31.8 33 31.8 36 C31.8 39.8 29.1 42.5 25.2 42.5 H13 V40.5 H14.8 V22 H13 V20 Z M18.6 22.8 V29.3 H24.4 C26.2 29.3 27.2 28.2 27.2 26.1 C27.2 23.9 26.2 22.8 24.4 22.8 H18.6 Z M18.6 32.1 V39.7 H24.8 C26.9 39.7 28 38.4 28 35.9 C28 33.4 26.9 32.1 24.8 32.1 H18.6 Z"
            fill={onDark ? `url(#${goldId})` : `url(#${goldDarkId})`}
            className={onDark ? undefined : "dark:hidden"}
          />
          {!onDark && (
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M13 20 H25.2 C28.6 20 30.8 22 30.8 25.2 C30.8 27.6 29.5 29.3 27.4 30.2 C30.1 31 31.8 33 31.8 36 C31.8 39.8 29.1 42.5 25.2 42.5 H13 V40.5 H14.8 V22 H13 V20 Z M18.6 22.8 V29.3 H24.4 C26.2 29.3 27.2 28.2 27.2 26.1 C27.2 23.9 26.2 22.8 24.4 22.8 H18.6 Z M18.6 32.1 V39.7 H24.8 C26.9 39.7 28 38.4 28 35.9 C28 33.4 26.9 32.1 24.8 32.1 H18.6 Z"
              fill={`url(#${goldId})`}
              className="hidden dark:block"
            />
          )}

          {/* Letter E (Coupled Precision Bar Geometry) */}
          <path
            d="M34.5 20 H50.5 V25.2 H48.2 L47.2 23.1 H40.1 V29.5 H46.8 L48.6 31.25 L46.8 33 H40.1 V39.4 H47.2 L48.2 37.3 H50.5 V42.5 H34.5 V40.5 H36.3 V22 H34.5 V20 Z"
            fill={onDark ? `url(#${goldId})` : `url(#${goldDarkId})`}
            className={onDark ? undefined : "dark:hidden"}
          />
          {!onDark && (
            <path
              d="M34.5 20 H50.5 V25.2 H48.2 L47.2 23.1 H40.1 V29.5 H46.8 L48.6 31.25 L46.8 33 H40.1 V39.4 H47.2 L48.2 37.3 H50.5 V42.5 H34.5 V40.5 H36.3 V22 H34.5 V20 Z"
              fill={`url(#${goldId})`}
              className="hidden dark:block"
            />
          )}
        </g>
      </svg>
    </div>
  );
}
