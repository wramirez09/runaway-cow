export default function Cow({ className = "", variant = 0 }) {
  // four small variants of the same mark, chosen by index
  const spotPaths = [
    "M62 38c4-1 7 1 8 4-2 2-6 3-9 1-1-2 0-4 1-5z",
    "M34 38c-4-1-7 1-8 4 2 2 6 3 9 1 1-2 0-4-1-5z",
    "M62 38c4-1 7 1 8 4-2 2-6 3-9 1-1-2 0-4 1-5zM30 54c3 0 5 2 5 4-2 2-5 1-6-1-1-2 0-3 1-3z",
    "",
  ];
  const spot = spotPaths[variant % spotPaths.length];
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 42c0-12 10-22 22-22h16c12 0 22 10 22 22v10c0 14-10 26-24 28-3 .5-6 .5-9 0C32 78 20 66 20 52V42z"
        fill="#fff"
        stroke="#141414"
        strokeWidth="3"
      />
      <path
        d="M26 34c-6-2-12-8-12-14 6 0 14 4 16 10"
        fill="#fff"
        stroke="#141414"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M74 34c6-2 12-8 12-14-6 0-14 4-16 10"
        fill="#fff"
        stroke="#141414"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <ellipse cx="50" cy="68" rx="16" ry="12" fill="#fff" stroke="#141414" strokeWidth="3" />
      <circle cx="44" cy="67" r="2" fill="#141414" />
      <circle cx="56" cy="67" r="2" fill="#141414" />
      <circle cx="38" cy="48" r="3" fill="#141414" />
      <circle cx="62" cy="48" r="3" fill="#141414" />
      {spot && <path d={spot} fill="#141414" />}
    </svg>
  );
}
