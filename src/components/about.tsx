import Image from "next/image";
import { BLUR_DATA_URL } from "@/lib/image-blur";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-background px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">
          ABOUT US
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
          Where Every Dish Tells a Story
        </h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="space-y-4 text-muted-foreground">
            {/* PLACEHOLDER COPY */}
            <p>
              At Flavour Art Caterers, we bring premium taste and elegant
              presentation to every event. From customized menus featuring
              Indian, Chinese, South Indian, and Continental cuisines to complete{" "}
              <strong className="font-medium text-foreground">
                event management in Ranchi
              </strong>{" "}
              — we craft experiences that your guests will remember forever.
            </p>
            <p>
              Based in Ranchi, we&apos;ve been trusted by hundreds of families
              and businesses to make their celebrations truly special.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border shadow-sm">
            <Image
              src={ABOUT_IMAGE}
              alt="Premium catering spread and event setup"
              fill
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
