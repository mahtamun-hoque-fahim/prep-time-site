/* A phone frame drawn in CSS around one of the app's 720 x 1600 screenshots. */
export function Phone({
  src,
  alt,
  className = "",
  reveal,
}: {
  src: string;
  alt: string;
  className?: string;
  reveal?: string;
}) {
  return (
    <div className={`phone ${className}`} data-reveal={reveal}>
      <img src={src} alt={alt} width={720} height={1600} loading="lazy" />
    </div>
  );
}
