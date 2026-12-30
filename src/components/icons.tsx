type IconProps = { size?: number; className?: string };

function stroke(d: string, width = 2.4) {
  return function Icon({ size = 16, className }: IconProps) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <path d={d} />
      </svg>
    );
  };
}

export const ArrowRight = stroke("M5 12h14M13 6l6 6-6 6");
export const ArrowLeft = stroke("M19 12H5M11 6l-6 6 6 6", 2.2);
export const ArrowUpRight = stroke("M7 17 17 7M8 7h9v9");
export const Check = stroke("M5 12.5l4.5 4.5L19 7", 3);
export const Dumbbell = stroke("M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12", 1.8);
export const Apple = stroke("M12 7c-3-2-8-1-8 5 0 5 3 9 5 9 1.2 0 1.8-.6 3-.6s1.8.6 3 .6c2 0 5-4 5-9 0-6-5-7-8-5zM12 7c0-2 1-4 3-4", 1.8);
export const Stethoscope = stroke("M6 3v6a4 4 0 0 0 8 0V3M10 13v2a5 5 0 0 0 10 0v-3M22 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0", 1.8);
export const Building = stroke("M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 9h1M15 9h1M8 13h1M15 13h1", 1.8);

export const WhatsApp = stroke("M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z", 2);

export function Spark({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" fill="currentColor" />
    </svg>
  );
}

export const Phone = stroke("M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z", 1.8);
export const Mail = stroke("M3 5h18v14H3zM3 7l9 6 9-6", 1.8);

export const Search = stroke("M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0M20.5 20.5 16 16", 2.2);
export const Minus = stroke("M6 12h12", 2.6);
export const Plus = stroke("M6 12h12M12 6v12", 2.6);

/* Health check */
export const Scale = stroke("M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M8 11a4 4 0 0 1 8 0zM12 11l1.5-2", 1.8);
export const Flame = stroke("M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3.5 2-4.5 0 2 1 2.5 2 2.5 0-3 0-6 2-9z", 1.8);
export const Drop = stroke("M12 3c4 5 6.5 8 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 11 8 8 12 3zM9 15a3 3 0 0 0 3 3", 1.8);
export const Moon = stroke("M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z", 1.8);
export const Ruler = stroke("M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4", 1.8);
export const Heart = stroke("M12 20S4 15 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20zM7 12h3l1.5-2.5L13 14l1-2h3", 1.6);
export const Bolt = stroke("M13 3 5 14h6l-1 7 8-11h-6z", 1.8);
