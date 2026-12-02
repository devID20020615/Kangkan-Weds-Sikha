import React from 'react';

interface MotifProps {
  className?: string;
}

/**
 * Ornate Fulam Jaapi — Assam's ceremonial bamboo & tokou-pat dome hat
 * with crimson arches, gold chumki diamond motifs, and finial spire.
 */
export function FulamJaapi({ className = 'w-24 h-16' }: MotifProps) {
  return (
    <svg viewBox="0 0 180 118" fill="none" className={className} aria-hidden="true">
      {/* Finial spire */}
      <path d="M90 6 L94.5 17 L90 21 L85.5 17 Z" fill="#AD7C28" />
      <circle cx="90" cy="6" r="3.2" fill="#9B1B26" stroke="#AD7C28" strokeWidth="1.2" />

      {/* Outer woven bamboo rim shadow */}
      <path
        d="M90 19 L168 88 Q90 112 12 88 Z"
        fill="#F4E7CF"
        stroke="#AD7C28"
        strokeWidth="2.2"
      />

      {/* Crimson ceremonial velvet dome */}
      <path
        d="M90 23 L160 85 Q90 105 20 85 Z"
        fill="#9B1B26"
        stroke="#D9B675"
        strokeWidth="1.4"
      />

      {/* Inner concentric golden ribs */}
      <path d="M68 43 Q90 52 112 43" stroke="#E8C984" strokeWidth="1.2" />
      <path d="M51 58 Q90 71 129 58" stroke="#E8C984" strokeWidth="1.3" />
      <path d="M34 73 Q90 89 146 73" stroke="#E8C984" strokeWidth="1.4" />

      {/* Radial weaving struts */}
      <path d="M90 23 L90 95" stroke="#D9B675" strokeWidth="0.9" opacity="0.65" />
      <path d="M90 23 L60 91" stroke="#D9B675" strokeWidth="0.85" opacity="0.55" />
      <path d="M90 23 L120 91" stroke="#D9B675" strokeWidth="0.85" opacity="0.55" />
      <path d="M90 23 L36 86" stroke="#D9B675" strokeWidth="0.8" opacity="0.45" />
      <path d="M90 23 L144 86" stroke="#D9B675" strokeWidth="0.8" opacity="0.45" />

      {/* Traditional ivory & gold phul diamond medallions */}
      <g fill="#FAF5EA" stroke="#AD7C28" strokeWidth="0.8">
        <path d="M90 36 L95 42 L90 48 L85 42 Z" />
        <path d="M90 56 L96.5 63.5 L90 71 L83.5 63.5 Z" />
        <path d="M64 68 L69.5 74.5 L64 81 L58.5 74.5 Z" />
        <path d="M116 68 L121.5 74.5 L116 81 L110.5 74.5 Z" />
        <path d="M40 77 L44.5 82 L40 87 L35.5 82 Z" />
        <path d="M140 77 L144.5 82 L140 87 L135.5 82 Z" />
      </g>

      {/* Gold chumki centers inside phuls */}
      <g fill="#AD7C28">
        <circle cx="90" cy="42" r="1.6" />
        <circle cx="90" cy="63.5" r="2" />
        <circle cx="64" cy="74.5" r="1.7" />
        <circle cx="116" cy="74.5" r="1.7" />
        <circle cx="40" cy="82" r="1.3" />
        <circle cx="140" cy="82" r="1.3" />
      </g>

      {/* Scalloped woven ivory lower trim */}
      <path
        d="M16 87 Q53 102 90 103 Q127 102 164 87"
        stroke="#FAF5EA"
        strokeWidth="2.4"
        strokeDasharray="4 4"
      />
      <path
        d="M12 88 Q90 113 168 88"
        stroke="#9B1B26"
        strokeWidth="1.6"
      />
    </svg>
  );
}

/**
 * Heirloom Assamese Bell-Metal Xorai (Xophura / Dhaakoni Xorai)
 * Symbol of honour, reverence, and warm Assamese hospitality.
 */
export function AssameseXorai({ className = 'w-14 h-16' }: MotifProps) {
  return (
    <svg viewBox="0 0 100 120" fill="none" className={className} aria-hidden="true">
      {/* Pinnacle spire */}
      <circle cx="50" cy="11" r="3.5" fill="#AD7C28" />
      <path d="M50 14.5 L55 24 L45 24 Z" fill="#9B1B26" stroke="#AD7C28" strokeWidth="1.2" />

      {/* Domed Dhaakoni lid */}
      <path
        d="M45 24 C32 32 23 46 21 58 L79 58 C77 46 68 32 55 24 Z"
        fill="#F4E5C3"
        stroke="#AD7C28"
        strokeWidth="1.6"
      />
      {/* Ornamental band on dome */}
      <path d="M26 48 Q50 53 74 48" stroke="#9B1B26" strokeWidth="1.4" />
      <path d="M35 36 Q50 40 65 36" stroke="#AD7C28" strokeWidth="1" />
      <path d="M50 39 L53.5 43.5 L50 48 L46.5 43.5 Z" fill="#9B1B26" />

      {/* Wide offering tray rim */}
      <path
        d="M12 58 L88 58 L80 68 L20 68 Z"
        fill="#DFC07D"
        stroke="#8C621B"
        strokeWidth="1.5"
      />
      <path d="M16 62 L84 62" stroke="#9B1B26" strokeWidth="1.1" />

      {/* Pedestal stem */}
      <path
        d="M39 68 C41 78 40 86 35 94 L65 94 C60 86 59 78 61 68 Z"
        fill="#EED9AA"
        stroke="#AD7C28"
        strokeWidth="1.5"
      />
      <path d="M39 80 L61 80" stroke="#9B1B26" strokeWidth="1.2" />

      {/* Flared base */}
      <path
        d="M27 94 L73 94 L80 106 L20 106 Z"
        fill="#DFC07D"
        stroke="#8C621B"
        strokeWidth="1.5"
      />
      <path d="M23 101 L77 101" stroke="#9B1B26" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * Traditional Gach-Buta motif from Assamese Mekhela Sador weaving:
 * Stylized sacred Kalpavriksha tree flanked by symmetrical facing birds.
 */
export function GachButaEmblem({
  className = 'w-60 h-44',
  animate = false,
}: MotifProps & { animate?: boolean }) {
  return (
    <svg
      viewBox="0 0 260 190"
      fill="none"
      className={`${className} ${animate ? 'gach-buta-animate' : ''}`}
      aria-hidden="true"
    >
      {/* Tree trunk & geometric stepped crown */}
      <g stroke="#AD7C28" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="gach-buta-stroke" pathLength={1} d="M130 176 V84" />
        <path className="gach-buta-stroke" pathLength={1} d="M130 14 L164 52 H96 Z" />
        <path className="gach-buta-stroke" pathLength={1} d="M130 36 L180 86 H80 Z" />
        <path className="gach-buta-stroke" pathLength={1} d="M130 62 L166 102 H94 Z" />
        {/* Lower ceremonial boughs */}
        <path className="gach-buta-stroke" pathLength={1} d="M130 152 Q96 152 52 145" />
        <path className="gach-buta-stroke" pathLength={1} d="M130 152 Q164 152 208 145" />
        {/* Ground base ornament */}
        <path className="gach-buta-stroke" pathLength={1} d="M98 176 H162" />
      </g>

      {/* Crimson phul accents inside the tree */}
      <g fill="#9B1B26">
        <path d="M130 28 L135 34 L130 40 L125 34 Z" />
        <path d="M130 52 L136 59 L130 66 L124 59 Z" />
        <path d="M130 76 L135 82 L130 88 L125 82 Z" />
      </g>

      {/* Left facing bird */}
      <g stroke="#9B1B26" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path
          className="gach-buta-stroke"
          pathLength={1}
          d="M46 130 C54 112 82 110 98 122 C95 137 72 144 46 130 Z"
        />
        <circle className="gach-buta-stroke" pathLength={1} cx="102" cy="115" r="7.5" />
        <path className="gach-buta-stroke" pathLength={1} d="M109.5 114 L120 117 L109.5 120" />
        <path className="gach-buta-stroke" pathLength={1} d="M46 130 L20 118 M46 130 L23 138 M46 130 L28 147" />
        <path className="gach-buta-stroke" pathLength={1} d="M71 139 V148 M81 138 V148" />
        <path className="gach-buta-stroke" pathLength={1} d="M98 107 L95 101 M103 107 L104 100" />
      </g>
      <circle cx="104" cy="113.5" r="1.8" fill="#AD7C28" />

      {/* Right mirrored facing bird */}
      <g transform="translate(260 0) scale(-1 1)">
        <g stroke="#9B1B26" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path
            className="gach-buta-stroke"
            pathLength={1}
            d="M46 130 C54 112 82 110 98 122 C95 137 72 144 46 130 Z"
          />
          <circle className="gach-buta-stroke" pathLength={1} cx="102" cy="115" r="7.5" />
          <path className="gach-buta-stroke" pathLength={1} d="M109.5 114 L120 117 L109.5 120" />
          <path className="gach-buta-stroke" pathLength={1} d="M46 130 L20 118 M46 130 L23 138 M46 130 L28 147" />
          <path className="gach-buta-stroke" pathLength={1} d="M71 139 V148 M81 138 V148" />
          <path className="gach-buta-stroke" pathLength={1} d="M98 107 L95 101 M103 107 L104 100" />
        </g>
        <circle cx="104" cy="113.5" r="1.8" fill="#AD7C28" />
      </g>
    </svg>
  );
}

/**
 * Phulam Gamosa square medallion icon for the Heritage Grid.
 */
export function GamosaMedallion({ className = 'w-14 h-14' }: MotifProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="6" width="68" height="68" fill="#FAF5EA" stroke="#AD7C28" strokeWidth="1.3" />
      <rect x="11" y="11" width="58" height="58" fill="none" stroke="#9B1B26" strokeWidth="1.4" />
      {/* Woven crimson diamond phul */}
      <path d="M40 18 L62 40 L40 62 L18 40 Z" fill="#9B1B26" />
      <path d="M40 25 L55 40 L40 55 L25 40 Z" fill="#FAF5EA" />
      <path d="M40 31 L49 40 L40 49 L31 40 Z" fill="#9B1B26" />
      <path d="M40 36 L44 40 L40 44 L36 40 Z" fill="#AD7C28" />
      {/* Corner loom dots */}
      <circle cx="20" cy="20" r="2" fill="#AD7C28" />
      <circle cx="60" cy="20" r="2" fill="#AD7C28" />
      <circle cx="20" cy="60" r="2" fill="#AD7C28" />
      <circle cx="60" cy="60" r="2" fill="#AD7C28" />
    </svg>
  );
}

/**
 * Golden Muga Silk Kinkhwap / Mirijim woven diamond rosette.
 */
export function MugaLoomMedallion({ className = 'w-14 h-14' }: MotifProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <circle cx="40" cy="40" r="33" fill="#F4E6C5" stroke="#AD7C28" strokeWidth="1.4" />
      <circle cx="40" cy="40" r="27" fill="none" stroke="#AD7C28" strokeWidth="0.9" strokeDasharray="3 3" />
      {/* Interlocking diamond star */}
      <path d="M40 15 L52 40 L40 65 L28 40 Z" fill="none" stroke="#9B1B26" strokeWidth="1.4" />
      <path d="M15 40 L40 28 L65 40 L40 52 Z" fill="none" stroke="#9B1B26" strokeWidth="1.4" />
      <path d="M40 24 L56 40 L40 56 L24 40 Z" fill="#AD7C28" opacity="0.22" />
      <path d="M40 31 L49 40 L40 49 L31 40 Z" fill="#9B1B26" />
      <circle cx="40" cy="40" r="3" fill="#FAF5EA" />
    </svg>
  );
}

/**
 * Delicate Kopou Phul (Assamese Foxtail Orchid) botanical corner ornament.
 */
export function KopouPhulSprig({ className = 'w-20 h-20' }: MotifProps) {
  return (
    <svg viewBox="0 0 90 90" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 8 C30 10 52 24 68 52 C74 62 78 72 80 82"
        stroke="#AD7C28"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M14 14 C8 28 10 42 18 52" stroke="#AD7C28" strokeWidth="1" strokeLinecap="round" />
      <path d="M22 12 C38 8 54 10 66 18" stroke="#AD7C28" strokeWidth="1" strokeLinecap="round" />
      {/* Tiny crimson-gold orchid petals */}
      {[
        [24, 16],
        [35, 22],
        [46, 30],
        [56, 40],
        [64, 51],
        [71, 63],
        [76, 74],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r={idx < 4 ? 2.6 : 2} fill="#9B1B26" opacity={0.85 - idx * 0.06} />
          <circle cx={cx - 4} cy={cy + 3.5} r={1.6} fill="#AD7C28" opacity={0.75} />
        </g>
      ))}
    </svg>
  );
}

/**
 * Editorial inline diamond hairline divider echoing Gamosa motifs.
 */
export function GamosaDiamondDivider({ className = 'w-full max-w-xs mx-auto' }: MotifProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#AD7C28]/50 to-[#AD7C28]/70" />
      <svg viewBox="0 0 44 16" className="w-11 h-4 shrink-0" fill="none">
        <path d="M6 8 L11 3 L16 8 L11 13 Z" stroke="#AD7C28" strokeWidth="1.1" />
        <path d="M22 1.5 L28.5 8 L22 14.5 L15.5 8 Z" fill="#9B1B26" />
        <path d="M22 5.2 L24.8 8 L22 10.8 L19.2 8 Z" fill="#FAF5EA" />
        <path d="M28 8 L33 3 L38 8 L33 13 Z" stroke="#AD7C28" strokeWidth="1.1" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#AD7C28]/50 to-[#AD7C28]/70" />
    </div>
  );
}

/**
 * Stylized heirloom cartographic illustration of the Brahmaputra Valley route
 * to Matia (near AGVB), Goalpara, Assam.
 */
export function GoalparaRouteMap({
  lang,
  className = 'w-full h-auto',
}: {
  lang: 'as' | 'en';
  className?: string;
}) {
  const labels =
    lang === 'as'
      ? {
          river: 'ব্ৰহ্মপুত্ৰ নদী',
          goalpara: 'গোৱালপাৰা চহৰ',
          matia: 'মাটিয়া (AGVB ৰ ওচৰত)',
          venueTag: 'বিবাহ স্থান',
          krishnai: 'কৃষ্ণাই',
          guwahati: 'গুৱাহাটী (১১৫ কিঃমিঃ)',
          nh: 'NH-17',
        }
      : {
          river: 'Brahmaputra River',
          goalpara: 'Goalpara Town',
          matia: 'Matia (near AGVB)',
          venueTag: 'Wedding Residence',
          krishnai: 'Krishnai',
          guwahati: 'Guwahati (115 km)',
          nh: 'NH-17',
        };

  return (
    <svg viewBox="0 0 520 330" fill="none" className={className} role="img" aria-label={labels.matia}>
      {/* Archival map parchment background */}
      <rect width="520" height="330" fill="#F6EEDD" />
      <rect x="10" y="10" width="500" height="310" stroke="#AD7C28" strokeOpacity="0.45" strokeWidth="1" />
      <rect x="15" y="15" width="490" height="300" stroke="#9B1B26" strokeOpacity="0.18" strokeWidth="0.8" />

      {/* Subtle cartographic grid */}
      <g stroke="#AD7C28" strokeOpacity="0.12" strokeWidth="0.75">
        <line x1="130" y1="15" x2="130" y2="315" />
        <line x1="260" y1="15" x2="260" y2="315" />
        <line x1="390" y1="15" x2="390" y2="315" />
        <line x1="15" y1="115" x2="505" y2="115" />
        <line x1="15" y1="220" x2="505" y2="220" />
      </g>

      {/* Flowing Brahmaputra River */}
      <path
        d="M15 92 C95 72 175 110 265 92 C355 74 435 104 505 84 L505 114 C435 134 355 104 265 122 C175 140 95 102 15 122 Z"
        fill="#D6E1E0"
        opacity="0.75"
      />
      <path
        d="M15 105 C95 85 175 123 265 105 C355 87 435 117 505 97"
        stroke="#6B8E8E"
        strokeWidth="1.2"
        strokeDasharray="6 6"
        opacity="0.6"
      />
      <text
        x="342"
        y="83"
        fill="#4A6B6B"
        fontSize="11"
        fontStyle="italic"
        fontFamily="Cormorant Garamond, Noto Serif Bengali, serif"
      >
        {labels.river}
      </text>

      {/* NH-17 Route Curve: Goalpara -> Matia -> Krishnai -> Guwahati */}
      <path
        d="M84 156 Q162 184 226 196 Q315 212 372 224 Q432 234 472 208"
        stroke="#AD7C28"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M84 156 Q162 184 226 196 Q315 212 372 224 Q432 234 472 208"
        stroke="#9B1B26"
        strokeWidth="1.8"
        strokeDasharray="6 4"
        strokeLinecap="round"
      />

      {/* NH-17 Label */}
      <rect x="284" y="196" width="44" height="18" rx="2" fill="#FAF5EA" stroke="#AD7C28" strokeWidth="0.9" />
      <text x="306" y="208.5" textAnchor="middle" fill="#634B42" fontSize="10" fontWeight="600">
        {labels.nh}
      </text>

      {/* Goalpara Town Node */}
      <circle cx="84" cy="156" r="5" fill="#FAF5EA" stroke="#241410" strokeWidth="1.8" />
      <text x="84" y="142" textAnchor="middle" fill="#241410" fontSize="11.5" fontWeight="600">
        {labels.goalpara}
      </text>

      {/* Krishnai Node */}
      <circle cx="372" cy="224" r="4.5" fill="#FAF5EA" stroke="#634B42" strokeWidth="1.6" />
      <text x="372" y="246" textAnchor="middle" fill="#634B42" fontSize="11">
        {labels.krishnai}
      </text>

      {/* Guwahati Direction Node */}
      <circle cx="472" cy="208" r="4.5" fill="#FAF5EA" stroke="#634B42" strokeWidth="1.6" />
      <text x="458" y="193" textAnchor="end" fill="#634B42" fontSize="11">
        {labels.guwahati}
      </text>

      {/* Featured Matia Residence Marker */}
      <g>
        <circle cx="226" cy="196" r="22" fill="#9B1B26" opacity="0.11" />
        <circle cx="226" cy="196" r="12" fill="#9B1B26" opacity="0.2" />
        <path d="M226 177 L235 196 L226 205 L217 196 Z" fill="#9B1B26" stroke="#FAF5EA" strokeWidth="1.5" />
        <circle cx="226" cy="194" r="2.6" fill="#FAF5EA" />

        {/* Venue Callout Box */}
        <rect x="134" y="226" width="184" height="44" fill="#FFFDF8" stroke="#9B1B26" strokeWidth="1.1" />
        <text x="226" y="244" textAnchor="middle" fill="#9B1B26" fontSize="10.5" fontWeight="600">
          {labels.venueTag}
        </text>
        <text x="226" y="261" textAnchor="middle" fill="#241410" fontSize="12" fontWeight="600">
          {labels.matia}
        </text>
      </g>

      {/* Compass Rose (Top-Left) */}
      <g transform="translate(56 54)">
        <circle cx="0" cy="0" r="18" stroke="#AD7C28" strokeWidth="0.9" fill="#FAF5EA" />
        <path d="M0 -14 L3.5 -3 L0 0 L-3.5 -3 Z" fill="#9B1B26" />
        <path d="M0 14 L3.5 3 L0 0 L-3.5 3 Z" fill="#AD7C28" />
        <path d="M-14 0 L-3 -3.5 L0 0 L-3 3.5 Z" fill="#AD7C28" opacity="0.6" />
        <path d="M14 0 L3 -3.5 L0 0 L3 3.5 Z" fill="#AD7C28" opacity="0.6" />
        <text x="0" y="-21" textAnchor="middle" fill="#634B42" fontSize="9" fontWeight="600">
          N
        </text>
      </g>
    </svg>
  );
}
