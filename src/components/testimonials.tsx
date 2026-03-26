import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const items = [
  {
    quote:
      "The food was absolutely divine and the service was impeccable. Our wedding guests are still talking about it!",
    name: "Priya & Rahul",
    event: "Wedding Reception",
  },
  {
    quote:
      "Flavour Art handled our entire corporate annual dinner — catering, decoration, everything. Flawless execution.",
    name: "Amit K.",
    event: "Corporate Event",
  },
  {
    quote:
      "From the menu planning to the final cleanup, they were professional and caring. Made our anniversary truly special.",
    name: "Suman & Deepak",
    event: "Anniversary",
  },
] as const;

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-background px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">
          WHAT OUR CLIENTS SAY
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
          Trusted by Hundreds of Families
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Real feedback from celebrations we&apos;ve had the honour to serve
          — including{" "}
          <span className="text-foreground/90">
            wedding catering in Ranchi
          </span>{" "}
          and corporate events.
        </p>

        {/* PLACEHOLDER TESTIMONIALS */}
        <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible">
          {items.map((t) => (
            <Card
              key={t.name}
              className="min-w-[min(100%,20rem)] shrink-0 snap-center border-border/80 bg-card sm:min-w-0"
            >
              <CardContent className="flex flex-col gap-4 pt-6">
                <div className="flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 fill-current"
                      aria-hidden
                    />
                  ))}
                </div>
                <blockquote className="italic text-muted-foreground">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.event}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
