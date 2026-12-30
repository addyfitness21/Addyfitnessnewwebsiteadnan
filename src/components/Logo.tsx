const art = (name: string) => ({ mask: `url(/brand/logo-${name}.webp) center / contain no-repeat` });

/** The lifter on its own, in the colour of the text around it. Size it with `h-*`. */
export function LogoMark({ className = "h-11" }: { className?: string }) {
  return <span aria-hidden="true" className={`block aspect-[954/709] bg-current ${className}`} style={art("mark")} />;
}

/** The words ADDY FITNESS on their own. */
export function LogoWords({ className = "h-8" }: { className?: string }) {
  return <span aria-hidden="true" className={`block aspect-[990/388] bg-current ${className}`} style={art("words")} />;
}

/** The full logo: lifter and words side by side. */
export function Logo({ className = "h-11" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark className="h-full" />
      <LogoWords className="h-[74%]" />
    </span>
  );
}
