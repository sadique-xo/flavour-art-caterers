import Image from "next/image";
import { buttonVariants } from "@/components/ui/button-variants";
import { SECTION_IDS } from "@/lib/constants";
import { WHATSAPP_URLS } from "@/lib/constants";
import { BLUR_DATA_URL } from "@/lib/image-blur";
import { cn } from "@/lib/utils";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1920&q=80";

export function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-end">
      <Image
        src={HERO_IMAGE}
        alt="Elegant wedding and event catering setup"
        fill
        priority
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/95 via-[#1a1a1a]/50 to-[#6b1d2a]/25"
        aria-hidden
      />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-32 sm:px-6 sm:pb-20">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-[#fdf8f0] sm:text-5xl md:text-6xl">
            Crafting Perfection for Your Special Moments
          </h1>
          <p className="mt-2 max-w-xl text-lg text-[#fdf8f0]/90 sm:text-xl">
            Premium catering &amp; complete event management in Ranchi — from
            intimate dinners to grand celebrations. Trusted{" "}
            <span className="whitespace-nowrap">
              caterers in Ranchi
            </span>{" "}
            for wedding catering and corporate events.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={WHATSAPP_URLS.quote}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 justify-center bg-accent px-8 text-base text-accent-foreground hover:bg-accent/90"
            )}
          >
            Get a Free Quote
          </a>
          <a
            href={`#${SECTION_IDS.gallery}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 justify-center border-[#fdf8f0]/60 bg-transparent px-8 text-base text-[#fdf8f0] hover:bg-[#fdf8f0]/10"
            )}
          >
            View Our Work
          </a>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-4 border-t border-[#fdf8f0]/20 pt-8 text-sm text-[#fdf8f0]/85">
          {/* PLACEHOLDER NUMBERS */}
          <span className="font-medium">500+ Events Catered</span>
          <span className="hidden sm:inline" aria-hidden>
            |
          </span>
          <span className="font-medium">1000+ Happy Guests</span>
          <span className="hidden sm:inline" aria-hidden>
            |
          </span>
          <span className="font-medium">100–1000+ Guest Capacity</span>
        </div>
      </div>
    </section>
  );
}
