"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type {
  EventTypeId,
  EventVibeId,
  PlannerEventOption,
  PlannerVibeOption,
} from "@/lib/site-data";

interface EventPlannerProps {
  events: readonly PlannerEventOption[];
  vibes: readonly PlannerVibeOption[];
}

export function EventPlanner({ events, vibes }: EventPlannerProps) {
  const [eventId, setEventId] = useState<EventTypeId>("wedding");
  const [guests, setGuests] = useState(120);
  const [vibeId, setVibeId] = useState<EventVibeId>("garden");

  const selectedEvent = events.find((e) => e.id === eventId) ?? events[0];
  const selectedVibe = vibes.find((v) => v.id === vibeId) ?? vibes[0];

  const previewImage =
    eventId === "wedding" && vibeId === "garden"
      ? selectedVibe
      : vibeId === "elegant" || vibeId === "modern"
        ? selectedVibe
        : selectedEvent;

  const eventNoun = selectedEvent.label.toLowerCase();
  const conceptLine = `A ${selectedVibe.adjective} ${eventNoun} for ${guests} guests`;
  const consultationHref = `/contact?type=${selectedEvent.id}&guests=${guests}&vibe=${selectedVibe.id}`;

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
      <div className="space-y-12 lg:col-span-7">
        {/* Step 1: Event Type */}
        <div>
          <p className="flex items-baseline gap-3 font-heading text-2xl text-ink">
            <span className="font-heading text-lg italic text-accent">01</span>
            What are we gathering for?
          </p>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {events.map((option) => {
              const active = option.id === eventId;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setEventId(option.id)}
                  aria-pressed={active}
                  className={`group relative overflow-hidden text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    active
                      ? "ring-2 ring-ink ring-offset-2 ring-offset-sand"
                      : "opacity-85 hover:opacity-100"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
                    <Image
                      src={option.image}
                      alt={option.alt}
                      width={450}
                      height={338}
                      quality={65}
                      sizes="(min-width: 1024px) 150px, (min-width: 640px) 22vw, 42vw"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 transition-colors ${
                        active ? "bg-ink/25" : "bg-ink/35 group-hover:bg-ink/20"
                      }`}
                    />
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-paper text-ink"
                      >
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="h-3 w-3"
                        >
                          <path d="m3.5 8.5 3 3 6-6.5" />
                        </svg>
                      </span>
                    )}
                  </div>
                  <span
                    className={`block py-2.5 text-center text-sm font-medium transition-colors ${
                      active
                        ? "bg-ink text-paper"
                        : "bg-paper text-ink group-hover:text-accent"
                    }`}
                  >
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Guest Count */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <label
              htmlFor="planner-guests"
              className="flex items-baseline gap-3 font-heading text-2xl text-ink"
            >
              <span className="font-heading text-lg italic text-accent">02</span>
              Around how many guests?
            </label>
            <output
              htmlFor="planner-guests"
              className="font-heading text-3xl font-normal tracking-tight text-ink tabular-nums"
            >
              {guests}{" "}
              <span className="font-body text-sm font-normal text-ink/70">
                guests
              </span>
            </output>
          </div>
          <div className="mt-6">
            <input
              id="planner-guests"
              type="range"
              min={20}
              max={500}
              step={10}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="harbour-range"
            />
            <div className="mt-3 flex justify-between text-xs text-ink/60 tabular-nums">
              <span>20 · Intimate</span>
              <span>150</span>
              <span>300</span>
              <span>500 · Grand</span>
            </div>
          </div>
        </div>

        {/* Step 3: Vibe */}
        <div>
          <p className="flex items-baseline gap-3 font-heading text-2xl text-ink">
            <span className="font-heading text-lg italic text-accent">03</span>
            Choose the atmosphere
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {vibes.map((vibe) => {
              const active = vibe.id === vibeId;
              return (
                <button
                  key={vibe.id}
                  type="button"
                  onClick={() => setVibeId(vibe.id)}
                  aria-pressed={active}
                  className={`px-5 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    active
                      ? "border border-ink bg-ink text-paper"
                      : "border border-ink/20 bg-paper/70 text-ink hover:border-ink hover:bg-paper"
                  }`}
                >
                  {vibe.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Preview Card */}
      <div className="lg:col-span-5">
        <div className="overflow-hidden bg-paper lg:sticky lg:top-28">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
            <Image
              key={previewImage.image}
              src={previewImage.image}
              alt={previewImage.alt}
              width={900}
              height={675}
              quality={65}
              sizes="(min-width: 1024px) 460px, calc(100vw - 48px)"
              className="page-enter h-full w-full object-cover"
            />
          </div>

          <div className="p-8 md:p-9">
            <p className="caption">Your first sketch</p>
            <h3 className="mt-2 font-heading text-2xl leading-snug font-normal tracking-tight text-ink sm:text-[1.75rem]">
              {conceptLine}
            </h3>

            <p className="mt-3 font-heading text-base italic text-ink/75">
              {selectedVibe.signatureDetail}.
            </p>

            <div className="mt-6 border-t border-sand pt-6">
              <p className="font-heading text-lg text-ink">
                What we’d look after
              </p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink/85">
                {selectedEvent.included.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-px w-3 shrink-0 bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href={consultationHref}
                className="inline-flex w-full items-center justify-center bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Send this sketch to Claire
              </Link>
              <p className="mt-3 text-center text-sm text-muted">
                Your choices travel with you into the note. Nothing to pay,
                nothing to sign.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
