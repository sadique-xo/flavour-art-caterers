import type { LucideIcon } from "lucide-react";
import {
  Baby,
  Building2,
  Cake,
  Camera,
  Crown,
  Heart,
  Music,
  PartyPopper,
  Sparkles,
  UtensilsCrossed,
  Users,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const catering: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: UtensilsCrossed,
    title: "Wedding Catering",
    description: "Grand menus for your biggest day",
  },
  {
    icon: Building2,
    title: "Corporate Events",
    description: "Professional catering that impresses every guest",
  },
  {
    icon: Cake,
    title: "Birthday Parties",
    description: "Fun, flavourful spreads for all ages",
  },
  {
    icon: Heart,
    title: "Anniversary Celebrations",
    description: "Elegant dining for milestone moments",
  },
  {
    icon: Users,
    title: "Family Gatherings",
    description: "Home-style warmth, professional quality",
  },
  {
    icon: Baby,
    title: "Naming Ceremonies",
    description: "Traditional feasts with a modern touch",
  },
];

const events: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Sparkles,
    title: "Decoration",
    description: "Stunning setups that set the mood",
  },
  {
    icon: Camera,
    title: "Photography",
    description: "Capturing every precious moment",
  },
  {
    icon: Crown,
    title: "Royal Entry",
    description: "Make an entrance they'll never forget",
  },
  {
    icon: PartyPopper,
    title: "Artist Management",
    description: "Top performers for your event",
  },
  {
    icon: Music,
    title: "Music & Entertainment",
    description: "Setting the perfect tone all night",
  },
];

function ServiceGrid({
  items,
}: {
  items: { icon: LucideIcon; title: string; description: string }[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ icon: Icon, title, description }) => (
        <Card
          key={title}
          className={cn(
            "border-border/80 bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-t-[3px] hover:border-t-accent hover:shadow-md"
          )}
        >
          <CardHeader className="gap-3">
            <Icon
              className="size-9 text-accent"
              aria-hidden
              strokeWidth={1.5}
            />
            <CardTitle className="font-serif text-lg">{title}</CardTitle>
            <CardDescription className="text-base text-muted-foreground">
              {description}
            </CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-[#fdf8f0] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">
          OUR SERVICES
        </p>
        <h2 className="mt-2 max-w-3xl font-serif text-3xl font-semibold text-foreground sm:text-4xl">
          Everything You Need, Under One Roof
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          From intimate gatherings of 100 to grand celebrations of 1,000+ — we
          scale with your vision.{" "}
          <span className="text-foreground/90">
            Wedding catering in Ranchi
          </span>{" "}
          and beyond.
        </p>

        <h3 className="mt-14 font-serif text-xl font-semibold text-foreground">
          Catering Services
        </h3>
        <div className="mt-6">
          <ServiceGrid items={catering} />
        </div>

        <h3 className="mt-14 font-serif text-xl font-semibold text-foreground">
          Event Management
        </h3>
        <div className="mt-6">
          <ServiceGrid items={events} />
        </div>
      </div>
    </section>
  );
}
