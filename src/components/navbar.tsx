"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SECTION_IDS } from "@/lib/constants";
import { WHATSAPP_URLS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "About", href: `#${SECTION_IDS.about}` },
  { label: "Services", href: `#${SECTION_IDS.services}` },
  { label: "Menu", href: `#${SECTION_IDS.cuisines}` },
  { label: "Gallery", href: `#${SECTION_IDS.gallery}` },
  { label: "Testimonials", href: `#${SECTION_IDS.testimonials}` },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-transparent bg-background/95 backdrop-blur transition-shadow",
        scrolled && "border-border/60 shadow-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="#"
          className="font-serif text-lg font-semibold tracking-tight text-foreground sm:text-xl"
        >
          FLAVOUR{" "}
          <span className="text-accent">ART</span> CATERERS
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/90 transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URLS.quote}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-accent px-5 text-accent-foreground hover:bg-accent/90"
            )}
          >
            Get a Quote
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button variant="outline" size="icon" aria-label="Open menu">
                  <Menu className="size-5" />
                </Button>
              }
            />
            <SheetContent side="right" className="w-[min(100%,20rem)]">
              <SheetHeader>
                <SheetTitle className="font-serif text-left">Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 p-4 pt-0" aria-label="Mobile">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-lg px-3 py-2.5 text-base font-medium hover:bg-muted"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={WHATSAPP_URLS.quote}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 rounded-lg bg-accent px-3 py-2.5 text-center text-base font-medium text-accent-foreground"
                  onClick={() => setOpen(false)}
                >
                  Get a Quote
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
