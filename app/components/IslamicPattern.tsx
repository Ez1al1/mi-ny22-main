/**
 * Subtle full-width Islamic geometric divider.
 * Single repeating tile, low opacity, no animation — for use between sections.
 */
export default function IslamicPattern({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={"h-10 w-full text-emerald-700 " + className}
      style={{
        backgroundImage: 'url("/patterns/star.svg")',
        backgroundRepeat: "repeat",
        backgroundSize: "48px 48px",
        opacity: 0.18,
      }}
    />
  );
}
