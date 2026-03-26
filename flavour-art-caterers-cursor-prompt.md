# Cursor Prompt — Flavour Art Caterers Demo Website

## Context

You are building a demo website for **Flavour Art Caterers & Events**, a premium catering and event management service based in Ranchi, Jharkhand. They handle weddings, corporate events, birthdays, anniversaries, and family celebrations — from 100 to 1,000+ guests. They also offer full event management: decoration, photography, royal entry, artist management, and music/entertainment. Their cuisines cover Indian, Chinese, South Indian, and Continental.

Their existing domain (flavourartcaterers.in) has expired. This demo replaces it with a modern, conversion-focused site designed to generate WhatsApp inquiries.

## Tech Stack

- Next.js 14 with App Router (`/app` directory)
- Tailwind CSS for styling
- shadcn/ui for UI components (Button, Card, Sheet, Input, Textarea, Select, etc.)
- Google Fonts: Playfair Display (headings) + DM Sans (body)
- Deploy target: Vercel

## Design Requirements

### Color Palette
- Primary: `#6B1D2A` (deep maroon/burgundy)
- Accent: `#C9A84C` (warm gold — CTAs, highlights, icons, borders)
- Background: `#FDF8F0` (warm cream) for main sections, `#FFFFFF` for cards
- Dark sections: `#1A1A1A` or `#6B1D2A` for contrast blocks (hero, CTA bands, footer)
- Text: `#1A1A1A` (primary), `#5A5A5A` (secondary/muted)

### Typography
- Headings: `Playfair Display` — serif, elegant. Use for all h1/h2/h3.
- Body: `DM Sans` — clean, modern, 16px base
- Section labels: uppercase, letter-spacing `tracking-widest`, small text, gold color
- Use generous line-height and spacing — this is a premium brand

### Visual Mood
- Warm, celebratory, elegant — NOT dark/nightclub. Think premium Indian wedding aesthetic.
- Rich warm tones, gold accents, inviting photography
- Clean card-based layouts for services and menu
- Trust and credibility throughout — this is a high-ticket service business
- Mobile-first — most traffic from Instagram/WhatsApp shares

## Site Structure (Single Page, Sectioned)

### 1. Hero Section
- Full viewport height
- Background: warm-toned event/wedding setup placeholder image with dark gradient overlay from bottom
- Heading: "Crafting Perfection for Your Special Moments"
- Subtext: "Premium catering & complete event management in Ranchi — from intimate dinners to grand celebrations"
- Two CTAs: "Get a Free Quote" (gold filled button → `https://wa.me/918809971945?text=Hi%2C%20I'd%20like%20to%20get%20a%20quote%20for%20catering%20services`) and "View Our Work" (outline button → scrolls to gallery)
- Trust badges row at bottom of hero: "500+ Events Catered" | "1000+ Happy Guests" | "100–1000+ Guest Capacity" (mark as `{/* PLACEHOLDER NUMBERS */}`)

### 2. About Section
- Section label: "ABOUT US" (gold, uppercase, tracked)
- Heading: "Where Every Dish Tells a Story"
- 2-column layout (stacked on mobile):
  - Left: Text block — "At Flavour Art Caterers, we bring premium taste and elegant presentation to every event. From customized menus featuring Indian, Chinese, South Indian, and Continental cuisines to complete event management — we craft experiences that your guests will remember forever. Based in Ranchi, we've been trusted by hundreds of families and businesses to make their celebrations truly special."
  - Right: Placeholder image (event setup or food spread)
- Mark all copy with `{/* PLACEHOLDER COPY */}`

### 3. Services Section
- Section label: "OUR SERVICES"
- Heading: "Everything You Need, Under One Roof"
- Two subsections with card grids:

**Catering Services** (3-column grid, 2 on tablet, 1 on mobile):
- Wedding Catering — "Grand menus for your biggest day"
- Corporate Events — "Professional catering that impresses every guest"
- Birthday Parties — "Fun, flavourful spreads for all ages"
- Anniversary Celebrations — "Elegant dining for milestone moments"
- Family Gatherings — "Home-style warmth, professional quality"
- Naming Ceremonies — "Traditional feasts with a modern touch"

**Event Management** (similar grid):
- Decoration — "Stunning setups that set the mood"
- Photography — "Capturing every precious moment"
- Royal Entry — "Make an entrance they'll never forget"
- Artist Management — "Top performers for your event"
- Music & Entertainment — "Setting the perfect tone all night"

Each card: icon placeholder (use Lucide icons — UtensilsCrossed, Camera, Music, Sparkles, PartyPopper, Heart, Building2, Cake, Baby, Users, Crown), title, one-line description. Card style: white bg, subtle border, gold icon, hover: slight lift + gold border-top.

### 4. Cuisine Section
- Section label: "OUR CUISINES"
- Heading: "A Menu for Every Palate"
- 4 cards in responsive grid:
  - **Indian** — "Rich flavours from across the subcontinent"
  - **Chinese** — "Indo-Chinese favourites and authentic classics"
  - **South Indian** — "Traditional delicacies with authentic taste"
  - **Continental** — "Global flavours, elegantly presented"
- Each card: placeholder food image (Unsplash), cuisine name overlay at bottom with dark gradient
- Below cards: "Every menu is customized to your taste, guest count, and budget."
- CTA: "Discuss Your Menu" → WhatsApp link

### 5. Gallery Section
- Section label: "OUR WORK"
- Heading: "Celebrations We've Crafted"
- Masonry-style or uniform grid of 8 placeholder images (wedding setups, food platters, decorations, event venues)
- Use warm-toned Unsplash images: Indian wedding, catering spread, table setup, floral decoration, buffet, corporate event, birthday setup, dessert table
- Optional: subtle overlay on hover with event type label
- CTA below: "Follow us on Instagram for more →" linking to @flavourartcaterers_

### 6. Testimonials Section
- Section label: "WHAT OUR CLIENTS SAY"
- Heading: "Trusted by Hundreds of Families"
- 3 testimonial cards in a row (carousel on mobile):
  - Card 1: "The food was absolutely divine and the service was impeccable. Our wedding guests are still talking about it!" — Priya & Rahul, Wedding Reception `{/* PLACEHOLDER */}`
  - Card 2: "Flavour Art handled our entire corporate annual dinner — catering, decoration, everything. Flawless execution." — Amit K., Corporate Event `{/* PLACEHOLDER */}`
  - Card 3: "From the menu planning to the final cleanup, they were professional and caring. Made our anniversary truly special." — Suman & Deepak, Anniversary `{/* PLACEHOLDER */}`
- Each card: quote in italics, name bold, event type muted, 5 gold stars
- Mark all testimonials with `{/* PLACEHOLDER TESTIMONIALS */}`

### 7. Contact / Quote Section
- Dark section (maroon background `#6B1D2A` with pattern/texture overlay)
- Section label: "GET IN TOUCH" (cream colored)
- Heading: "Let's Plan Your Perfect Event"
- Two-column layout (stacked on mobile):
  - **Left column — Inquiry Form:**
    - Fields: Full Name (input), Phone Number (input), Event Type (select: Wedding, Corporate, Birthday, Anniversary, Family Gathering, Other), Expected Guest Count (select: Under 100, 100–300, 300–500, 500–1000, 1000+), Event Date (input type date), Message (textarea)
    - Submit button: "Send Inquiry on WhatsApp" (gold button)
    - On submit: construct WhatsApp message with form data and open `wa.me/918809971945?text=...` — NO backend needed
  - **Right column — Contact Info:**
    - Phone: 8809971945 (clickable tel: link)
    - Instagram: @flavourartcaterers_ (link)
    - Location: Ranchi, Jharkhand
    - Google Maps iframe embed for Ranchi
    - Hours: "Available 7 days a week for inquiries" (placeholder)

### 8. CTA Band
- Full-width gold (`#C9A84C`) background strip
- "Ready to make your event unforgettable?"
- Large white button: "Get a Free Quote Now" → WhatsApp

### 9. Footer
- Dark background (`#1A1A1A`)
- Flavour Art Caterers logo/text (Playfair Display)
- Quick links: Services, Cuisines, Gallery, Testimonials, Contact
- Contact: phone, Instagram, location
- **"Designed by sadique.co"** — links to https://sadique.co — MANDATORY, non-negotiable
- © 2026 Flavour Art Caterers & Events

## Sticky Navigation

- Fixed top nav, white/cream bg with subtle shadow on scroll
- Logo/brand name left ("FLAVOUR ART CATERERS" in Playfair, with gold accent)
- Hamburger menu on mobile (Sheet component from shadcn)
- Desktop: inline links — About, Services, Menu, Gallery, Testimonials, "Get a Quote" (gold button)
- Smooth scroll to sections

## Floating WhatsApp Button

- Fixed bottom-right, green WhatsApp icon on a circular green button
- Always visible, subtle bounce animation on first load
- Links to `wa.me/918809971945?text=Hi%2C%20I'm%20interested%20in%20your%20catering%20services`
- z-index above everything

## Technical Notes

- Use `next/image` with placeholder blur for images
- Meta tags: title "Flavour Art Caterers | Premium Catering & Event Management in Ranchi", description covering key services
- OG image placeholder
- Add JSON-LD structured data for LocalBusiness (catering service)
- SEO keywords in headings: "caterers in Ranchi", "wedding catering Ranchi", "event management Ranchi"
- All placeholder content clearly commented with `{/* PLACEHOLDER */}`
- Keep bundle minimal — server components where possible
- `robots.txt` and basic `sitemap.xml`

## File Structure

```
/app
  /layout.tsx        — root layout with fonts, metadata, JSON-LD
  /page.tsx          — main page importing all sections
/components
  /navbar.tsx        — sticky navigation
  /hero.tsx          — hero section
  /about.tsx         — about section
  /services.tsx      — services section (catering + event mgmt)
  /cuisines.tsx      — cuisine showcase
  /gallery.tsx       — portfolio gallery
  /testimonials.tsx  — testimonial cards
  /contact.tsx       — inquiry form + contact info + map
  /cta-band.tsx      — full-width CTA strip
  /footer.tsx        — footer with sadique.co credit
  /whatsapp-fab.tsx  — floating WhatsApp button
  /ui/               — shadcn components
/lib
  /utils.ts          — cn() helper, constants, WhatsApp URL builder
/public
  /images/           — placeholder images
```

## Important

- This is a DEMO site — their actual domain is expired, this replaces it
- **"Designed by sadique.co"** footer credit is mandatory
- The inquiry form should NOT need a backend — construct a WhatsApp message URL from the form fields and open it
- Prioritize mobile experience (Instagram-driven traffic)
- Warm, premium, celebratory aesthetic — not dark/moody
- All placeholder content clearly marked for easy swap when client provides real photos/copy
