const art = (name: string) => ({ mask: `url(/brand/logo-${name}.webp) center / contain no-repeat` });

/** The AddyFitness logo: lifter and lettering side by side, in the colour of the text around it. Size it with `h-*`. */
export function Logo({ className = "h-11" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex items-center gap-2 ${className}`}>
      <span className="aspect-[954/709] h-full bg-current" style={art("mark")} />
      <span className="aspect-[990/388] h-[74%] bg-current" style={art("words")} />
    </span>
  );
}
