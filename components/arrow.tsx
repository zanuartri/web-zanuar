export function Arrow({ size = 12, width = 1.6 }: { size?: number; width?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
    >
      <path d="M3 9 9 3M4 3h5v5" />
    </svg>
  );
}
