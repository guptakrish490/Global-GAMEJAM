import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { registerLink, registerPanel as copy } from "@/lib/content";

const className =
  "accent-glow inline-flex h-16 w-full max-w-md items-center justify-center gap-3 rounded-md bg-accent font-display text-xl font-bold text-on-accent hover:opacity-90";

export default function RegisterCta() {
  const label = (
    <>
      {copy.button}
      <ArrowRight aria-hidden="true" className="size-6" />
    </>
  );

  return (
    <Link href={registerLink.href} className={className}>
      {label}
    </Link>
  );
}
