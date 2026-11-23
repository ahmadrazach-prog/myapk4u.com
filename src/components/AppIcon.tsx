import type { AppEntry } from '../types/app.ts';

interface AppIconProps {
  app: AppEntry;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: { px: 40, radius: 'rounded-xl', box: 'w-10 h-10' },
  md: { px: 56, radius: 'rounded-2xl', box: 'w-14 h-14' },
  lg: { px: 80, radius: 'rounded-[20px]', box: 'w-20 h-20' },
} as const;

/**
 * Crisp, zero-CLS vector app emblem with fixed dimensions and subtle surface lighting.
 */
export function AppIcon({ app, size = 'md', className = '' }: AppIconProps) {
  const dim = SIZE_MAP[size];
  const gradId = `icon-grad-${app.slug}-${size}`;
  const { bgFrom, bgTo, accent, glyph } = app.iconStyle;

  return (
    <div
      className={`${dim.box} ${dim.radius} shrink-0 overflow-hidden shadow-sm ring-1 ring-black/10 dark:ring-white/10 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        width={dim.px}
        height={dim.px}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={bgFrom} />
            <stop offset="100%" stopColor={bgTo} />
          </linearGradient>
        </defs>

        <rect width="80" height="80" fill={`url(#${gradId})`} />
        <rect x="0" y="0" width="80" height="40" fill="white" fillOpacity="0.06" />

        {glyph === 'spotify' && (
          <g stroke={accent} strokeLinecap="round" strokeWidth="5.2" fill="none">
            <path d="M21 31.5C33.5 27.2 48.5 28.4 59 34.8" />
            <path d="M24.5 42.5C34.5 39.2 46.8 40.2 55.2 45.2" strokeWidth="4.6" />
            <path d="M28 53C35.8 50.6 45.2 51.3 51.8 55.2" strokeWidth="4" />
          </g>
        )}

        {glyph === 'unitv' && (
          <g>
            <rect x="16" y="20" width="48" height="32" rx="7" stroke={accent} strokeWidth="4" />
            <path d="M35 30.5L47 36L35 41.5V30.5Z" fill={accent} />
            <path d="M29 59H51" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {glyph === 'youcine' && (
          <g>
            <rect x="15" y="21" width="50" height="38" rx="9" fill="white" fillOpacity="0.14" stroke={accent} strokeWidth="3.2" />
            <path d="M34 31L50 40L34 49V31Z" fill={accent} />
          </g>
        )}

        {glyph === 'tvexpress' && (
          <g>
            <path d="M19 26H43" stroke={accent} strokeWidth="5" strokeLinecap="round" />
            <path d="M31 26V55" stroke={accent} strokeWidth="5" strokeLinecap="round" />
            <path d="M47 26L59 54" stroke={accent} strokeWidth="4.5" strokeLinecap="round" />
            <path d="M59 26L47 54" stroke={accent} strokeWidth="4.5" strokeLinecap="round" strokeOpacity="0.72" />
          </g>
        )}

        {glyph === 'redplay' && (
          <g>
            <circle cx="40" cy="40" r="22" stroke={accent} strokeWidth="3.5" strokeOpacity="0.35" />
            <path d="M34 28.5L53 40L34 51.5V28.5Z" fill={accent} />
          </g>
        )}

        {glyph === 'mfc' && (
          <g>
            <rect x="17" y="22" width="46" height="36" rx="6" stroke={accent} strokeWidth="3.8" />
            <path d="M26 22V58M54 22V58" stroke={accent} strokeWidth="3" strokeOpacity="0.6" />
            <path d="M35 33L47 40L35 47V33Z" fill={accent} />
          </g>
        )}

        {glyph === 'eppi' && (
          <g>
            <path
              d="M24 25H56M24 40H48M24 55H56"
              stroke={accent}
              strokeWidth="5.2"
              strokeLinecap="round"
            />
            <circle cx="56" cy="40" r="4.5" fill={accent} />
          </g>
        )}

        {glyph === 'futemax' && (
          <g>
            <circle cx="40" cy="40" r="21" stroke={accent} strokeWidth="3.8" />
            <polygon points="40,28 49,35 45.5,46 34.5,46 31,35" fill={accent} />
            <path
              d="M40 19V28M59 35L49 35M53 56L45.5 46M27 56L34.5 46M21 35L31 35"
              stroke={accent}
              strokeWidth="2.8"
            />
          </g>
        )}

        {glyph === 'magistv' && (
          <g>
            <path
              d="M19 55V25L40 43L61 25V55"
              stroke={accent}
              strokeWidth="5.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="40" cy="24" r="4.2" fill={accent} />
          </g>
        )}

        {glyph === 'xupertv' && (
          <g>
            <path
              d="M23 23L57 57M57 23L23 57"
              stroke={accent}
              strokeWidth="5.6"
              strokeLinecap="round"
            />
            <polygon points="36,33 48,40 36,47" fill="white" />
          </g>
        )}
      </svg>
    </div>
  );
}
