import Image from "next/image";
import { buttonVariants } from "@/components/ui/button-variants";
import { WHATSAPP_URLS } from "@/lib/constants";
import { BLUR_DATA_URL } from "@/lib/image-blur";
import { cn } from "@/lib/utils";

const cuisines = [
  {
    name: "Indian",
    description: "Rich flavours from across the subcontinent",
    src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Chinese",
    description: "Indo-Chinese favourites and authentic classics",
    src: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "South Indian",
    description: "Traditional delicacies with authentic taste",
    src: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Continental",
    description: "Global flavours, elegantly presented",
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
  },
] as const;

export function Cuisines() {
  return (
    <section
      id="cuisines"
      className="scroll-mt-24 bg-background px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">
          OUR CUISINES
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
          A Menu for Every Palate
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Explore Indian, Chinese, South Indian, and Continental — all tailored
          for your celebration.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cuisines.map((c) => (
            <div
              key={c.name}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-border shadow-sm"
            >
              <Image
                src={c.src}
                alt={c.name}
                fill
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-[#fdf8f0]">
                <h3 className="font-serif text-xl font-semibold">{c.name}</h3>
                <p className="mt-1 text-sm text-[#fdf8f0]/85">{c.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-muted-foreground">
          Every menu is customized to your taste, guest count, and budget.
        </p>
        <div className="mt-6 flex justify-center">
          <a
            href={WHATSAPP_URLS.menuDiscuss}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 bg-accent px-8 text-accent-foreground hover:bg-accent/90"
            )}
          >
            Discuss Your Menu
          </a>
        </div>
      </div>
    </section>
  );
}
