import Image from "next/image";
import { SITE } from "@/lib/constants";
import { BLUR_DATA_URL } from "@/lib/image-blur";

const galleryImages: { src: string; label: string; alt: string }[] = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    label: "Wedding",
    alt: "Indian wedding celebration decor",
  },
  {
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    label: "Catering spread",
    alt: "Catering food platters",
  },
  {
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
    label: "Table setup",
    alt: "Elegant event table setup",
  },
  {
    src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80",
    label: "Decoration",
    alt: "Floral event decoration",
  },
  {
    src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80",
    label: "Buffet",
    alt: "Buffet catering display",
  },
  {
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
    label: "Corporate",
    alt: "Corporate event venue",
  },
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
    label: "Birthday",
    alt: "Birthday celebration setup",
  },
  {
    src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80",
    label: "Desserts",
    alt: "Dessert table display",
  },
];

export function Gallery() {
  return (
    <section
      id="gallery"
      className="scroll-mt-24 bg-[#fdf8f0] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">
          OUR WORK
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
          Celebrations We&apos;ve Crafted
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          A glimpse of weddings, corporate events, and family celebrations —
          premium catering and decor across Ranchi.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {galleryImages.map((item) => (
            <div
              key={item.src}
              className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-card shadow-sm"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/40" />
              <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                <span className="rounded-full bg-[#fdf8f0]/95 px-3 py-1 text-xs font-medium text-foreground shadow">
                  {item.label}
                </span>
              </span>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center">
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Follow us on Instagram for more → @{SITE.instagramHandle}
          </a>
        </p>
      </div>
    </section>
  );
}
