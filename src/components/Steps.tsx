type Item = { title: string; text: string; icon?: React.ReactNode };

/** Dark panel with a row of numbered steps, or of points when each has its own icon. */
export function Steps({ title, note, items }: { title: string; note?: string; items: Item[] }) {
  return (
    <section className="mx-auto w-full max-w-344 px-2 py-6 sm:px-4">
      <div className="flex flex-col gap-6 rounded-[28px] bg-pine p-5 pt-7 text-white sm:p-9">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 className="font-display text-[clamp(28px,3.2vw,44px)] leading-[1.04]">{title}</h2>
          {note && <p className="text-[14px] text-fog">{note}</p>}
        </div>
        <ol className={`grid lg:gap-6 ${items.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
          {items.map(({ title, text, icon }, i) => (
            <li key={title} className="flex gap-4 border-t border-white/20 py-4 lg:flex-col lg:gap-5 lg:pb-0 lg:pt-5">
              <span className="w-9 flex-none font-display text-[32px] leading-none text-lime lg:text-[38px]">{icon ?? i + 1}</span>
              <span className="flex flex-col gap-1">
                <strong className="text-[18px] leading-[1.25]">{title}</strong>
                <span className="text-[15px] leading-[1.5] text-fog">{text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
