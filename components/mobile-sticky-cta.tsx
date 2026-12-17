"use client";

import { usePathname } from "next/navigation";
import { CTAButton } from "@/components/ui/cta-button";
import { cn } from "@/lib/utils";

export function MobileStickyCTA() {
  const isHomePage = usePathname() === "/";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-3 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] backdrop-blur md:hidden">
      <div className={cn(isHomePage && "flex gap-2")}>
        <a
          href="/new-patient-offer"
          className={cn(
            "rounded-full bg-navy px-4 py-3 text-center text-sm font-semibold text-white",
            isHomePage ? "min-w-0 flex-1 px-2 whitespace-nowrap" : "block w-full",
          )}
        >
          Book $49 visit
        </a>
        {isHomePage && (
          <CTAButton
            href="/book"
            label="Existing patients"
            variant="outline"
            className="min-w-0 flex-1 justify-center whitespace-nowrap px-2 tracking-normal"
            campaign="homepage"
            content="existing-patient"
          />
        )}
      </div>
    </div>
  );
}
