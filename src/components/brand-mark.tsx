type BrandMarkProps = {
  className?: string;
  idPrefix?: string;
};

export function BrandMark({
  className,
  idPrefix = "brand",
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      role="img"
      aria-label="Concept Revolution Career Institute emblem"
    >
      <defs>
        <linearGradient
          id={`${idPrefix}-bg`}
          x1="12"
          y1="8"
          x2="84"
          y2="90"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#793BEB" />
          <stop offset="0.52" stopColor="#5420B5" />
          <stop offset="1" stopColor="#241052" />
        </linearGradient>
        <linearGradient
          id={`${idPrefix}-gold`}
          x1="26"
          y1="78"
          x2="70"
          y2="18"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFE45C" />
          <stop offset="0.55" stopColor="#FFF3B0" />
          <stop offset="1" stopColor="#FFD84A" />
        </linearGradient>
      </defs>

      <circle cx="48" cy="48" r="46" fill={`url(#${idPrefix}-bg)`} />
      <circle
        cx="48"
        cy="48"
        r="42"
        fill="none"
        stroke={`url(#${idPrefix}-gold)`}
        strokeWidth="1.4"
        opacity="0.9"
      />

      <g stroke={`url(#${idPrefix}-gold)`} strokeWidth="1.5" strokeLinecap="round">
        <path d="M48 18.5v4" />
        <path d="m37.5 22 2 3.5" />
        <path d="m58.5 22-2 3.5" />
        <path d="m31 30.5 3 2.4" />
        <path d="m65 30.5-3 2.4" />
      </g>
      <circle cx="48" cy="31.5" r="6.2" fill={`url(#${idPrefix}-gold)`} />

      <path
        d="M25.5 51.5c7.7-2.4 15-1.3 22.5 3.8 7.5-5.1 14.8-6.2 22.5-3.8v17.2c-7.7-2.4-15-1.3-22.5 3.8-7.5-5.1-14.8-6.2-22.5-3.8V51.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M48 55.3v13.4"
        stroke="#5420B5"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M30.5 68.5c5.6-1.5 10.9-.7 17.5 3.4 6.6-4.1 11.9-4.9 17.5-3.4"
        stroke={`url(#${idPrefix}-gold)`}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.9"
      />
      <circle cx="72" cy="43" r="1.6" fill="#E83E91" />
      <circle cx="24" cy="43" r="1.6" fill="#FFE45C" />
    </svg>
  );
}
