"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import { productCategories } from "@/data/products";

interface EnquiryFormProps {
  defaultInterest?: string;
}

export function EnquiryForm({ defaultInterest = "PVC Doors" }: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [location, setLocation] = useState("");
  const [interest, setInterest] = useState(defaultInterest);
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const composeMessage = () => {
    return [
      "Hello Vinayaga Enterprises (Puducherry),",
      `Name: ${name.trim() || "Customer"}`,
      `Mobile: ${mobile.trim()}`,
      `Location: ${location.trim() || "Puducherry"}`,
      `Product Interest: ${interest}`,
      `Requirement: ${details.trim() || "Requesting quotation / site measurement"}`,
    ].join("\n");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanedDigits = mobile.replace(/\D/g, "");
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (cleanedDigits.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (location.trim().length < 2) {
      setError("Please enter your locality or city (e.g., Lawspet, Puducherry).");
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    const waUrl = buildWhatsAppUrl(composeMessage());
    return (
      <div className="rounded-2xl border border-forest-900/20 bg-forest-50 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-forest-800" />
          <div>
            <h3 className="font-display text-xl font-semibold text-charcoal-900">
              Enquiry Prepared Successfully
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-charcoal-700">
              Thank you, <span className="font-semibold">{name}</span>. Your requirement for{" "}
              <span className="font-semibold">{interest}</span> in{" "}
              <span className="font-semibold">{location}</span> is ready. Send it directly on
              WhatsApp for the fastest response from our Puducherry showroom.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-charcoal-200 bg-white p-4 text-xs text-charcoal-700 whitespace-pre-line">
          {composeMessage()}
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest-800 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-700"
          >
            <MessageCircle className="h-4 w-4" />
            Send Enquiry via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setDetails("");
            }}
            className="inline-flex items-center justify-center rounded-xl border border-charcoal-300 bg-white px-5 py-3 text-sm font-semibold text-charcoal-800 transition hover:bg-ivory-50"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
        >
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
            Customer Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-charcoal-200 bg-ivory-50 px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:border-forest-800 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enquiry-mobile" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
            Mobile Number *
          </label>
          <input
            id="enquiry-mobile"
            type="tel"
            inputMode="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="10-digit mobile number"
            className="mt-1.5 w-full rounded-xl border border-charcoal-200 bg-ivory-50 px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:border-forest-800 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-location" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
            Location / Area *
          </label>
          <input
            id="enquiry-location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Lawspet, Puducherry"
            className="mt-1.5 w-full rounded-xl border border-charcoal-200 bg-ivory-50 px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:border-forest-800 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enquiry-interest" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
            Product Interest
          </label>
          <select
            id="enquiry-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-charcoal-200 bg-ivory-50 px-4 py-3 text-sm text-charcoal-900 focus:border-forest-800 focus:bg-white focus:outline-none"
          >
            {productCategories.map((cat) => (
              <option key={cat.slug} value={cat.name}>
                {cat.name}
              </option>
            ))}
            <option value="Complete Home Package">Complete Home Package</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-details" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
          Requirement Details
        </label>
        <textarea
          id="enquiry-details"
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Approximate quantity, door/window sizes, preferred brand (Star Plastic / Qute / ARC / Real Plast), or site visit request..."
          className="mt-1.5 w-full rounded-xl border border-charcoal-200 bg-ivory-50 px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:border-forest-800 focus:bg-white focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-800 active:scale-[0.99]"
        >
          <Send className="h-4 w-4 text-gold-400" />
          Submit Quote Request
        </button>
        <a
          href={buildWhatsAppUrl(composeMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-forest-900/20 bg-forest-50 px-5 py-3.5 text-sm font-semibold text-forest-900 transition hover:bg-forest-100"
        >
          <MessageCircle className="h-4 w-4 text-forest-800" />
          Direct WhatsApp
        </a>
      </div>
    </form>
  );
}
