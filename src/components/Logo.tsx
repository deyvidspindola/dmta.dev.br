/* eslint-disable @next/next/no-img-element */
export function Logo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <img
      src="/brand/dmta-wordmark.svg"
      alt="DMTA"
      width={198}
      height={54}
      className={className}
    />
  );
}
