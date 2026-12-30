import { BookBar, type Booking } from "./BookBar";
import { Footer } from "./Footer";
import { WhatsApp } from "./icons";
import { waLink } from "@/lib/site";

const doctor: Booking = { label: "Book a doctor", href: "/healthcare#specialists" };

/** `help` shows the chat button on tablets and laptops. `bookBar` adds a booking bar at the bottom of the screen on phones: for a doctor, or for what you pass. */
export function PageShell({ children, footer = true, help = true, bookBar }: { children: React.ReactNode; footer?: boolean; help?: boolean; bookBar?: boolean | Booking }) {
  return (
    <>
      <a href="#main" className="fixed left-3 top-3 z-50 -translate-y-24 rounded-full bg-black px-5 py-3 font-semibold text-white focus:translate-y-0">Skip to content</a>
      <main id="main" className={`flex flex-col gap-3 bg-paper p-2 text-black sm:p-3 ${bookBar ? "max-md:pb-22" : ""}`}>
        {children}
        {footer && <Footer />}
      </main>
      {help && (
        <a href={waLink("Hi AddyFitness, I need some help.")} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-30 hidden min-h-13 items-center gap-2.5 rounded-full bg-lime pl-4 pr-5 text-[15px] font-semibold text-black shadow-[0_10px_28px_-8px_rgb(15_10_31/0.45)] hover:brightness-95 md:inline-flex">
          <WhatsApp size={20} />Need help? Chat
        </a>
      )}
      {bookBar && <BookBar {...(bookBar === true ? doctor : bookBar)} />}
    </>
  );
}
