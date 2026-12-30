/** Made-up sample data, labelled as a sample on screen. */
const checkIns = [["6am", 18], ["8am", 14], ["10am", 7], ["12pm", 4], ["4pm", 9], ["6pm", 21], ["8pm", 13]] as const;
const total = checkIns.reduce((sum, [, count]) => sum + count, 0);
const busiest = Math.max(...checkIns.map(([, count]) => count));

/** One calm screen of the gym software: how many members came in today, and when. */
export function GymSoftware() {
  return (
    <figure aria-label={`Sample of the gym software: ${total} check-ins today, busiest at 6pm`} className="flex h-64 flex-col gap-5 rounded-[24px] bg-white p-5 shadow-[0_24px_50px_-28px_rgb(11_75_71/0.55)] sm:p-6 md:h-full">
      <figcaption className="flex items-baseline gap-2.5">
        <strong className="text-[40px] leading-none tracking-[-0.05em]">{total}</strong>
        <span className="text-[16px]">check-ins today</span>
        <span className="ml-auto text-[13px] text-muted">Sample</span>
      </figcaption>
      <div aria-hidden="true" className="flex min-h-0 flex-1 items-stretch gap-2.5 sm:gap-4">
        {checkIns.map(([time, count], i) => (
          <span key={time} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2 text-[13px] text-muted">
            <span className="flex w-full min-h-0 flex-1 items-end"><span className={`grow-bar w-full rounded-[10px] ${count === busiest ? "bg-pine" : "bg-mint"}`} style={{ height: `${(count / busiest) * 100}%`, animationDelay: `${i * 60}ms` }} /></span>
            {time}
          </span>
        ))}
      </div>
    </figure>
  );
}
