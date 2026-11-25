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

        {glyph === 'downloader' && (
          <g stroke={accent} strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.2">
            <path d="M40 20V48" />
            <path d="M27 37L40 50L53 37" />
            <path d="M22 59H58" />
          </g>
        )}

        {glyph === 'vlc' && (
          <g>
            <path
              d="M40 16L54 57H26L40 16Z"
              fill={accent}
              fillOpacity="0.95"
              stroke="white"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M33.5 35H46.5" stroke="#1E293B" strokeWidth="4.4" strokeLinecap="round" />
            <path d="M29.5 47H50.5" stroke="#1E293B" strokeWidth="4.4" strokeLinecap="round" />
            <rect x="20" y="56" width="40" height="6" rx="3" fill="white" />
          </g>
        )}

        {glyph === 'kodi' && (
          <g>
            <rect
              x="25"
              y="25"
              width="30"
              height="30"
              rx="6"
              transform="rotate(45 40 40)"
              stroke={accent}
              strokeWidth="4.4"
              fill="white"
              fillOpacity="0.12"
            />
            <path
              d="M35 31V49M35 40L46 31M39 38L47 49"
              stroke={accent}
              strokeWidth="4.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {glyph === 'fdroid' && (
          <g>
            <rect x="20" y="29" width="40" height="30" rx="8" stroke={accent} strokeWidth="4" />
            <path d="M29 21L34 29M51 21L46 29" stroke={accent} strokeWidth="4" strokeLinecap="round" />
            <circle cx="33" cy="43" r="3.5" fill={accent} />
            <circle cx="47" cy="43" r="3.5" fill={accent} />
          </g>
        )}

        {glyph === 'newpipe' && (
          <g>
            <circle cx="40" cy="40" r="22" stroke={accent} strokeWidth="4" fill="white" fillOpacity="0.1" />
            <path d="M34 29L53 40L34 51V29Z" fill={accent} />
          </g>
        )}

        {glyph === 'smarttube' && (
          <g>
            <rect x="16" y="21" width="48" height="32" rx="7" stroke={accent} strokeWidth="4" />
            <path d="M35 31L48 37L35 43V31Z" fill={accent} />
            <path d="M28 60H52" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {glyph === 'plutotv' && (
          <g>
            <circle cx="40" cy="40" r="19" stroke={accent} strokeWidth="4.5" />
            <circle cx="40" cy="40" r="8" fill={accent} />
            <circle cx="57" cy="23" r="4" fill="white" />
          </g>
        )}

        {glyph === 'sendfiles' && (
          <g stroke={accent} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 33H55" />
            <path d="M46 24L56 33L46 42" />
            <path d="M59 49H25" />
            <path d="M34 40L24 49L34 58" />
          </g>
        )}

        {glyph === 'nova' && (
          <g>
            <path
              d="M22 57V23L52 57V23"
              stroke={accent}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M56 33L66 40L56 47V33Z" fill={accent} />
          </g>
        )}

        {glyph === 'jellyfin' && (
          <g>
            <path
              d="M40 16C31 16 18 45 22 55C26 64 54 64 58 55C62 45 49 16 40 16Z"
              stroke={accent}
              strokeWidth="4.2"
              fill="white"
              fillOpacity="0.12"
            />
            <path
              d="M40 31C35.5 31 30 45 32 50C34 54.5 46 54.5 48 50C50 45 44.5 31 40 31Z"
              fill={accent}
            />
          </g>
        )}

        {glyph === 'tvbro' && (
          <g>
            <circle cx="40" cy="39" r="19" stroke={accent} strokeWidth="4" />
            <ellipse cx="40" cy="39" rx="9" ry="19" stroke={accent} strokeWidth="3.2" />
            <path d="M22 39H58" stroke={accent} strokeWidth="3.2" />
            <path d="M29 63H51" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {glyph === 'localsend' && (
          <g>
            <circle cx="40" cy="40" r="6" fill={accent} />
            <circle cx="40" cy="40" r="14" stroke={accent} strokeWidth="3.6" strokeDasharray="6 5" />
            <circle cx="40" cy="40" r="22" stroke={accent} strokeWidth="3.2" strokeOpacity="0.7" />
            <path d="M52 24L60 20L56 29" stroke={accent} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {glyph === 'retroarch' && (
          <g>
            <path
              d="M23 32H57L62 49H50L53 56H44L41 49H39L36 56H27L30 49H18L23 32Z"
              fill={accent}
              fillOpacity="0.92"
            />
            <path d="M29 24L33 32M51 24L47 32" stroke={accent} strokeWidth="4" strokeLinecap="round" />
            <rect x="30" y="38" width="5" height="5" rx="1" fill="#0F172A" />
            <rect x="45" y="38" width="5" height="5" rx="1" fill="#0F172A" />
          </g>
        )}

        {glyph === 'obtainium' && (
          <g>
            <path
              d="M40 16L60 27.5V52.5L40 64L20 52.5V27.5L40 16Z"
              stroke={accent}
              strokeWidth="4.2"
              fill="white"
              fillOpacity="0.1"
              strokeLinejoin="round"
            />
            <path
              d="M40 28V49M31 41L40 50L49 41"
              stroke={accent}
              strokeWidth="4.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {glyph === 'tubi' && (
          <g>
            <path
              d="M23 27H57M40 27V56"
              stroke={accent}
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <circle cx="57" cy="52" r="5" fill={accent} />
          </g>
        )}

        {glyph === 'plex' && (
          <g>
            <path
              d="M28 20H43L56 40L43 60H28L41 40L28 20Z"
              fill={accent}
            />
          </g>
        )}
      </svg>
    </div>
  );
}
