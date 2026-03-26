"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SITE } from "@/lib/constants";
import { buildInquiryWhatsAppUrl, type InquiryPayload } from "@/lib/whatsapp";
const eventTypes = [
  "Wedding",
  "Corporate",
  "Birthday",
  "Anniversary",
  "Family Gathering",
  "Other",
] as const;

const guestCounts = [
  "Under 100",
  "100–300",
  "300–500",
  "500–1000",
  "1000+",
] as const;

export function Contact() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState<string>("");
  const [guestCount, setGuestCount] = useState<string>("");
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload: InquiryPayload = {
      fullName: fullName.trim() || "—",
      phone: phone.trim() || "—",
      eventType: eventType || "—",
      guestCount: guestCount || "—",
      eventDate,
      message: message.trim(),
    };
    const url = buildInquiryWhatsAppUrl(payload);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-primary px-4 py-20 text-primary-foreground sm:px-6 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.04%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-90"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-widest text-[#fdf8f0]/90 uppercase">
          GET IN TOUCH
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#fdf8f0] sm:text-4xl">
          Let&apos;s Plan Your Perfect Event
        </h2>
        <p className="mt-4 max-w-2xl text-[#fdf8f0]/85">
          Reach out for{" "}
          <span className="font-medium text-[#fdf8f0]">
            event management in Ranchi
          </span>{" "}
          and catering — we reply on WhatsApp.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-[#fdf8f0]">
                Full Name
              </Label>
              <Input
                id="fullName"
                name="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="border-[#fdf8f0]/30 bg-[#fdf8f0]/10 text-[#fdf8f0] placeholder:text-[#fdf8f0]/50"
                placeholder="Your name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-[#fdf8f0]">
                Phone Number
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="border-[#fdf8f0]/30 bg-[#fdf8f0]/10 text-[#fdf8f0] placeholder:text-[#fdf8f0]/50"
                placeholder="10-digit mobile"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[#fdf8f0]">Event Type</Label>
              <Select
                value={eventType}
                onValueChange={(v) => setEventType(v ?? "")}
              >
                <SelectTrigger className="w-full border-[#fdf8f0]/30 bg-[#fdf8f0]/10 text-[#fdf8f0]">
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  {eventTypes.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[#fdf8f0]">Expected Guest Count</Label>
              <Select
                value={guestCount}
                onValueChange={(v) => setGuestCount(v ?? "")}
              >
                <SelectTrigger className="w-full border-[#fdf8f0]/30 bg-[#fdf8f0]/10 text-[#fdf8f0]">
                  <SelectValue placeholder="Select range" />
                </SelectTrigger>
                <SelectContent>
                  {guestCounts.map((g) => (
                    <SelectItem key={g} value={g}>
                      {g}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="eventDate" className="text-[#fdf8f0]">
                Event Date
              </Label>
              <Input
                id="eventDate"
                name="eventDate"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="border-[#fdf8f0]/30 bg-[#fdf8f0]/10 text-[#fdf8f0] scheme-dark"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-[#fdf8f0]">
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="border-[#fdf8f0]/30 bg-[#fdf8f0]/10 text-[#fdf8f0] placeholder:text-[#fdf8f0]/50"
                placeholder="Tell us about your event..."
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="h-12 w-full bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Send Inquiry on WhatsApp
            </Button>
          </form>

          <div className="space-y-8 text-[#fdf8f0]/90">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#fdf8f0]">
                Contact
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href={`tel:${SITE.phoneTel}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:underline"
                  >
                    @{SITE.instagramHandle}
                  </a>
                </li>
                <li>{SITE.location}</li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#fdf8f0]">
                Hours
              </h3>
              <p className="mt-2 text-sm">
                Available 7 days a week for inquiries
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#fdf8f0]/20 shadow-lg">
              <iframe
                title="Ranchi, Jharkhand on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117223.02103652733!2d85.2512848!3d23.3441017!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e0aa85136c53%3A0x4b8b8b8b8b8b8b8b!2sRanchi%2C%20Jharkhand!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
