// TODO: replace with the real Anqa phoenix SVG exported from the Figma frame "Phoenix Logo - Anqa".
export function Logo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label="Anqa">
      <path
        d="M12 2c1 3.2 4.6 4.6 4.6 8.4A4.6 4.6 0 0 1 12 15a4.6 4.6 0 0 1-4.6-4.6C7.4 8.3 9.3 7 9.9 5 10.6 6.2 11.4 6.4 12 2Z"
        fill="var(--accent-primary)"
      />
      <path d="M4 12c1.2 4 3.7 6.4 8 10 4.3-3.6 6.8-6 8-10-2.2 2-4.6 2.8-8 2.8S6.2 14 4 12Z" fill="var(--accent-ai)" opacity=".85" />
    </svg>
  );
}
