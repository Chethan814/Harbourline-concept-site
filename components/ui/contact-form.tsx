"use client";

import { useActionState, useEffect, useState } from "react";
import {
  submitInquiry,
  type InquiryState,
} from "@/app/(site)/contact/actions";

const initialState: InquiryState = { status: "idle" };

const EVENT_LABELS: Record<string, string> = {
  wedding: "Wedding",
  corporate: "Corporate event",
  gala: "Gala",
  birthday: "Birthday dinner",
};

const VIBE_LABELS: Record<string, string> = {
  elegant: "Elegant & candlelit",
  modern: "Modern & architectural",
  garden: "Garden & twilight",
  grand: "Grand & black-tie",
};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitInquiry,
    initialState
  );
  const [summary, setSummary] = useState<string | null>(null);
  const [prefillMessage, setPrefillMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type");
    const guests = params.get("guests");
    const vibe = params.get("vibe");

    if (!type && !guests && !vibe) return;

    const eventLabel = type ? EVENT_LABELS[type] ?? type : "Gathering";
    const vibeLabel = vibe ? VIBE_LABELS[vibe] ?? vibe : "";
    const parts = [
      eventLabel,
      guests ? `${guests} guests` : "",
      vibeLabel ? `${vibeLabel} atmosphere` : "",
    ].filter(Boolean);

    setSummary(parts.join(" · "));
    setPrefillMessage(
      `We are planning a ${eventLabel.toLowerCase()}${
        guests ? ` for around ${guests} guests` : ""
      }${vibeLabel ? ` with a ${vibeLabel.toLowerCase()} feel` : ""}. We’d love to talk through ideas and availability.`
    );
  }, []);

  if (state.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-sand/45 p-8 md:p-10"
      >
        <h2 className="font-heading text-3xl font-normal tracking-tight text-ink">
          Thank you, {state.name}.
        </h2>
        <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-ink/80">
          The form works. This is a concept site, so your note wasn’t saved or
          sent to anyone. On a real build it would land in the client’s inbox.
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="space-y-6 border-t border-ink/15 pt-8"
    >
      {summary && (
        <div className="border-l border-accent bg-sand/40 px-4 py-3 text-sm text-ink">
          <span className="caption block">Your sketch from the planner</span>
          <span className="mt-1 block font-heading text-base">{summary}</span>
        </div>
      )}

      <div>
        <label
          htmlFor="inquiry-name"
          className="block text-sm font-medium text-ink"
        >
          Name
        </label>
        <input
          id="inquiry-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Your full name"
          className="mt-2 w-full border border-ink/20 bg-paper px-4 py-3 text-base text-ink sm:text-sm placeholder:text-muted/70 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-email"
            className="block text-sm font-medium text-ink"
          >
            Email
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            required
            pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
            title="Use a full email address, like you@example.com"
            autoComplete="email"
            placeholder="you@example.com"
            className="mt-2 w-full border border-ink/20 bg-paper px-4 py-3 text-base text-ink sm:text-sm placeholder:text-muted/70 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-date"
            className="block text-sm font-medium text-ink"
          >
            Event date{" "}
            <span className="font-normal tracking-normal text-muted normal-case">
              (optional)
            </span>
          </label>
          <input
            id="inquiry-date"
            name="eventDate"
            type="date"
            className="mt-2 w-full border border-ink/20 bg-paper px-4 py-3 text-base text-ink sm:text-sm focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="inquiry-message"
          className="block text-sm font-medium text-ink"
        >
          Message
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          required
          rows={5}
          defaultValue={prefillMessage}
          key={prefillMessage ? "prefilled" : "empty"}
          placeholder="Tell us about your occasion, estimated guest count, and ideas."
          className="mt-2 w-full resize-y border border-ink/20 bg-paper px-4 py-3 text-base text-ink sm:text-sm placeholder:text-muted/70 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent"
        />
      </div>

      {state.status === "error" && (
        <p
          role="alert"
          className="border border-accent/40 bg-accent/5 px-4 py-3 text-base text-ink sm:text-sm"
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center justify-center bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60"
      >
        {isPending ? "Sending..." : "Send it to Claire"}
      </button>
      <p className="text-sm leading-relaxed text-muted">
        This is a concept site. The form works, but nothing you type is saved
        or sent.
      </p>
    </form>
  );
}
