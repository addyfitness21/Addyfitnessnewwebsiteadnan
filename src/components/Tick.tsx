import { Check } from "./icons";

/** The round tick on anything you can choose, so the choice is never shown by colour alone. */
export function Tick({ on }: { on: boolean }) {
  return (
    <span aria-hidden="true" className={`inline-flex h-6 w-6 flex-none items-center justify-center rounded-full border-2 transition-colors ${on ? "border-pine bg-pine text-white" : "border-[#C3C6BC] bg-white"}`}>
      {on && <Check size={13} className="pop" />}
    </span>
  );
}
