// Small monoline SVG illustrations, one per project — designed to hint at
// what each project actually does rather than reusing a generic folder icon.
// Each is a self-contained component using currentColor + the accent palette
// via CSS custom properties, so they adapt to light/dark theme automatically.

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function TravelCover() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <circle cx="110" cy="58" r="34" {...strokeProps} opacity="0.9" />
      <path d="M110 24a34 34 0 010 68" {...strokeProps} opacity="0.5" />
      <path
        d="M76 92c6 14 18 24 34 24s28-10 34-24"
        {...strokeProps}
        opacity="0.4"
      />
      <path d="M110 40v18l12 8" {...strokeProps} />
      <circle cx="110" cy="58" r="2.4" fill="currentColor" stroke="none" />
      <path
        d="M40 112c8-4 18-6 28-2M152 110c10-4 20-6 30-2"
        {...strokeProps}
        opacity="0.35"
      />
    </svg>
  );
}

function BlogCover() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <rect x="46" y="28" width="70" height="84" rx="6" {...strokeProps} />
      <rect x="60" y="42" width="42" height="30" rx="3" {...strokeProps} opacity="0.6" />
      <path d="M60 84h42M60 96h28" {...strokeProps} opacity="0.5" />
      <rect x="128" y="50" width="52" height="62" rx="6" {...strokeProps} opacity="0.85" />
      <path d="M140 64h28M140 76h28M140 88h18" {...strokeProps} opacity="0.5" />
    </svg>
  );
}

function TechfolioCover() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <rect x="36" y="32" width="148" height="76" rx="8" {...strokeProps} />
      <path d="M36 50h148" {...strokeProps} opacity="0.6" />
      <circle cx="48" cy="41" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="58" cy="41" r="2.2" fill="currentColor" stroke="none" opacity="0.5" />
      <rect x="50" y="62" width="44" height="34" rx="4" {...strokeProps} opacity="0.7" />
      <path d="M106 64h66M106 76h66M106 88h44" {...strokeProps} opacity="0.45" />
    </svg>
  );
}

function BookingCover() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <rect x="54" y="30" width="112" height="80" rx="8" {...strokeProps} />
      <path d="M54 52h112" {...strokeProps} opacity="0.6" />
      <path d="M82 30v22M138 30v22" {...strokeProps} opacity="0.6" />
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={70 + col * 23}
            y={64 + row * 14}
            width="14"
            height="8"
            rx="2"
            fill="currentColor"
            stroke="none"
            opacity={row === 1 && col === 2 ? 0.9 : 0.25}
          />
        ))
      )}
    </svg>
  );
}

function HospitalCover() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <rect x="70" y="34" width="80" height="72" rx="8" {...strokeProps} />
      <path d="M98 50v40M78 70h40" {...strokeProps} opacity="0.8" />
      <path d="M70 106h80" {...strokeProps} opacity="0.5" />
      <circle cx="58" cy="96" r="10" {...strokeProps} opacity="0.4" />
      <circle cx="162" cy="96" r="10" {...strokeProps} opacity="0.4" />
    </svg>
  );
}

function MlCover() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <path d="M40 100 L80 60 L120 84 L180 38" {...strokeProps} opacity="0.85" />
      {[
        [40, 100],
        [80, 60],
        [120, 84],
        [180, 38],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill="currentColor" stroke="none" />
      ))}
      <path d="M40 112h148" {...strokeProps} opacity="0.3" />
      <path d="M40 112v-78" {...strokeProps} opacity="0.3" />
    </svg>
  );
}

const COVERS = {
  "travel-with-me": TravelCover,
  "visual-blogging-platform": BlogCover,
  techfolio: TechfolioCover,
  "travel-booking-system": BookingCover,
  "hospital-management-system": HospitalCover,
  "student-depression-predictor": MlCover,
};

export default function ProjectCover({ projectId }) {
  const Cover = COVERS[projectId];
  if (!Cover) return null;
  return <Cover />;
}
