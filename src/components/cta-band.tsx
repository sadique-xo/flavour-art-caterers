import { buttonVariants } from "@/components/ui/button-variants";
import { WHATSAPP_URLS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function CtaBand() {
  return (
    <section className="bg-accent px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <p className="font-serif text-2xl font-semibold text-accent-foreground sm:text-3xl">
          Ready to make your event unforgettable?
        </p>
        <a
          href={WHATSAPP_URLS.quote}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-12 shrink-0 border-0 bg-[#fdf8f0] px-8 text-base font-semibold text-primary shadow-sm hover:bg-[#fdf8f0]/90"
          )}
        >
          Get a Free Quote Now
        </a>
      </div>
    </section>
  );
}
