"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { BRAND, buildVeraiaWhatsApp } from "@/data/brand";
import { VERAIA_ROOMS, VERAIA_SUITES } from "@/data/accommodations";
import { VeraiaButton } from "./VeraiaButton";

function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

const ALL_STAYS = [
  ...VERAIA_SUITES.map((s) => `${s.name} (${s.rate})`),
  ...VERAIA_ROOMS.map((r) => `${r.name} (${r.rate})`),
  "Private Gathering / Full Estate Buyout",
];

export function StayEnquiryForm({ defaultOption }: { defaultOption?: string }) {
  const today = useMemo(() => new Date(), []);
  const [checkIn, setCheckIn] = useState(() => addDays(today, 21));
  const [checkOut, setCheckOut] = useState(() => addDays(today, 24));
  const [guests, setGuests] = useState("2 Guests");
  const [accommodation, setAccommodation] = useState(defaultOption ?? ALL_STAYS[3]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const confirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted) {
      confirmRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [submitted]);

  const whatsappUrl = buildVeraiaWhatsApp(
    `Hello ${BRAND.name} Estate Host,\nI would love to enquire about ${accommodation} from ${checkIn} to ${checkOut} (${guests}).\nGuest: ${name || "Guest"} (${email || "N/A"}${phone ? `, ${phone}` : ""})${
      notes ? `\nNotes: ${notes}` : ""
    }`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        ref={confirmRef}
        className="bg-[var(--sand)] border border-[var(--line-dark)] p-8 sm:p-11 space-y-6"
      >
        <p className="type-caps text-[var(--taupe)]">Enquiry Received</p>
        <h3 className="type-h3">
          Your stay request is <span className="font-serif-italic">with our host.</span>
        </h3>
        <p className="text-[15px] leading-[1.68] text-[var(--taupe)]">
          Thank you, <span className="text-[var(--ink)]">{name}</span>. Our Kandy Highlands
          estate desk is reviewing availability for{" "}
          <span className="text-[var(--ink)]">{accommodation}</span> ({checkIn} →{" "}
          {checkOut}, {guests}) and will reply personally to{" "}
          <span className="text-[var(--ink)]">{email}</span> within one working day.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <VeraiaButton
            label="Continue on WhatsApp"
            href={whatsappUrl}
            external
            variant="dark"
          />
          <VeraiaButton
            label="Edit Enquiry"
            variant="outline-dark"
            onClick={() => setSubmitted(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[var(--sand)] border border-[var(--line-dark)] p-7 sm:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="veraia-checkin" className="block mb-2 type-caps text-[var(--ink)]">
            Arrival
          </label>
          <input
            id="veraia-checkin"
            type="date"
            required
            value={checkIn}
            onChange={(e) => {
              const v = e.target.value;
              setCheckIn(v);
              if (v >= checkOut) setCheckOut(addDays(new Date(v), 1));
            }}
            className="field-veraia"
          />
        </div>
        <div>
          <label htmlFor="veraia-checkout" className="block mb-2 type-caps text-[var(--ink)]">
            Departure
          </label>
          <input
            id="veraia-checkout"
            type="date"
            required
            min={addDays(new Date(checkIn), 1)}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="field-veraia"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="veraia-suite" className="block mb-2 type-caps text-[var(--ink)]">
            Suite, Room or Occasion
          </label>
          <select
            id="veraia-suite"
            value={accommodation}
            onChange={(e) => setAccommodation(e.target.value)}
            className="field-veraia"
          >
            {ALL_STAYS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="veraia-guests" className="block mb-2 type-caps text-[var(--ink)]">
            Guests
          </label>
          <select
            id="veraia-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="field-veraia"
          >
            <option value="1 Guest">1 Guest</option>
            <option value="2 Guests">2 Guests</option>
            <option value="3 Guests">3 Guests</option>
            <option value="4 Guests">4 Guests</option>
            <option value="Private Gathering (10+)">Private Gathering (10+)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="veraia-name" className="block mb-2 type-caps text-[var(--ink)]">
            Full Name
          </label>
          <input
            id="veraia-name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field-veraia"
          />
        </div>
        <div>
          <label htmlFor="veraia-email" className="block mb-2 type-caps text-[var(--ink)]">
            Email Address
          </label>
          <input
            id="veraia-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="field-veraia"
          />
        </div>
      </div>

      <div>
        <label htmlFor="veraia-phone" className="block mb-2 type-caps text-[var(--ink)]">
          Telephone / WhatsApp (Optional)
        </label>
        <input
          id="veraia-phone"
          type="tel"
          autoComplete="tel"
          placeholder="+94 77 000 0000"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="field-veraia"
        />
      </div>

      <div>
        <label htmlFor="veraia-notes" className="block mb-2 type-caps text-[var(--ink)]">
          Notes for Our Estate Host
        </label>
        <textarea
          id="veraia-notes"
          placeholder="Colombo transfer, dietary preferences, thermal ritual booking, or celebration notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="field-veraia"
        />
      </div>

      <div className="pt-2">
        <VeraiaButton type="submit" label="Begin Your Stay" variant="dark" />
      </div>
    </form>
  );
}
