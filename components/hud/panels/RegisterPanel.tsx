import { Crown } from "lucide-react";
import { registerPanel as copy } from "@/lib/content";
import RegisterCta from "./RegisterCta";

/** The reward for reaching the throne. */
export default function RegisterPanel() {
  return (
    <div className="flex flex-col items-center gap-5 py-2 text-center">
      <span className="accent-glow flex size-16 items-center justify-center rounded-full border border-accent">
        <Crown aria-hidden="true" className="size-8 text-accent" />
      </span>
      <div>
        <p className="font-mono text-sm tracking-widest text-accent uppercase">
          {copy.eyebrow}
        </p>
        <p className="mt-2 font-display text-3xl font-bold text-balance">
          {copy.headline}
        </p>
        <p className="mx-auto mt-2 max-w-md text-lo">{copy.pitch}</p>
      </div>

      <RegisterCta />
    </div>
  );
}
