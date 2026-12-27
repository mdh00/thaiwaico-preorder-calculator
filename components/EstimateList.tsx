"use client";

import { useMemo, useState } from "react";
import {
  calculateItem,
  calculateLocalCourierFee,
  formatLkr,
  GOOGLE_FORM_URL,
  type EstimateItem,
} from "@/lib/pricing";

type EstimateListProps = {
  items: EstimateItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
};

export default function EstimateList({ items, onRemove, onClear }: EstimateListProps) {
  const [includeCourier, setIncludeCourier] = useState(true);
  const [copied, setCopied] = useState(false);

  const totals = useMemo(() => {
    const weight = items.reduce((sum, item) => sum + item.weightGrams * item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + calculateItem(item.priceThb, item.weightGrams, item.quantity).lineTotalLkr, 0);
    const courierFee = calculateLocalCourierFee(weight);
    return { weight, subtotal, courierFee, grandTotal: subtotal + (includeCourier ? courierFee : 0) };
  }, [items, includeCourier]);

  async function copySummary() {
    const lines = items.map((item, index) => {
      const breakdown = calculateItem(item.priceThb, item.weightGrams, item.quantity);
      return `${index + 1}. ${item.name} — Qty ${item.quantity} | ฿${item.priceThb.toLocaleString()} each | ${item.weightGrams}g each | ${formatLkr(breakdown.lineTotalLkr)}`;
    });
    const summary = [
      "Thaiwaico — GMMTV Shop Pre-Order Estimate",
      "",
      ...(lines.length ? lines : ["No items added yet."]),
      "",
      `Total estimated weight: ${totals.weight.toLocaleString()}g (${(totals.weight / 1000).toFixed(2)}kg)`,
      `Items estimated subtotal: ${formatLkr(totals.subtotal)}`,
      `Local courier fee: ${includeCourier ? `${formatLkr(totals.courierFee)} (included)` : `${formatLkr(totals.courierFee)} (pay upon delivery)`}`,
      `Estimated grand total: ${formatLkr(totals.grandTotal)}`,
      "",
      "Estimate only — please confirm final charges with the admin.",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-5">
      <section className="panel overflow-hidden" aria-labelledby="estimate-heading">
        <div className="flex items-center justify-between border-b border-stone-100 px-5 py-5 sm:px-7">
          <div className="flex items-start gap-3">
            <span className="icon-tile" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8"><path d="M5 7h14M5 12h14M5 17h8" strokeLinecap="round" /><path d="M3 4h18v16H3z" strokeLinejoin="round" /></svg>
            </span>
            <div>
              <p className="eyebrow">Your shopping list</p>
              <h2 id="estimate-heading" className="mt-1 text-xl font-bold tracking-tight text-stone-900">Estimate</h2>
            </div>
          </div>
          {items.length > 0 && <button className="text-xs font-semibold text-stone-500 transition hover:text-rose-600" onClick={onClear} type="button">Clear all</button>}
        </div>

        {items.length === 0 ? (
          <div className="px-6 py-12 text-center sm:py-14">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand-ink">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.6"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 2-1.6L21 8H6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>
            </div>
            <h3 className="mt-4 font-semibold text-stone-800">Your estimate starts here</h3>
            <p className="mx-auto mt-1 max-w-xs text-sm leading-6 text-stone-500">Add a GMMTV Shop item to see its estimated cost in Sri Lankan Rupees.</p>
          </div>
        ) : (
          <ul className="divide-y divide-stone-100 px-5 sm:px-7">
            {items.map((item) => {
              const breakdown = calculateItem(item.priceThb, item.weightGrams, item.quantity);
              return (
                <li className="py-5" key={item.id}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="break-words font-semibold text-stone-900">{item.name}</h3>
                      <p className="mt-1.5 text-xs leading-5 text-stone-500">Qty {item.quantity} <span className="mx-1.5 text-stone-300">·</span> ฿{item.priceThb.toLocaleString()} each <span className="mx-1.5 text-stone-300">·</span> {item.weightGrams}g each</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-bold text-stone-900">{formatLkr(breakdown.lineTotalLkr)}</p>
                      <p className="mt-1 text-[11px] text-stone-400">{formatLkr(breakdown.finalUnitPriceLkr)} / unit</p>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end border-t border-dashed border-stone-200 pt-3 text-xs text-stone-500">
                    <button className="font-medium text-stone-400 transition hover:text-rose-600" type="button" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`}>Remove</button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <div className="border-t border-stone-100 bg-[#fbfafc] p-5 sm:p-7">
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-3 text-stone-600">
              <span>Total estimated weight</span>
              <span className="font-semibold text-stone-800">{totals.weight.toLocaleString()}g <span className="font-normal text-stone-500">/ {(totals.weight / 1000).toFixed(2)}kg</span></span>
            </div>
            <div className="flex items-center justify-between gap-3 text-stone-600">
              <span>Items estimated subtotal</span>
              <span className="font-semibold text-stone-800">{formatLkr(totals.subtotal)}</span>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-3.5">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-stone-700">Local courier fee</span>
                <span className="font-semibold text-stone-900">{formatLkr(totals.courierFee)}</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2" role="group" aria-label="Courier payment option">
                <button type="button" onClick={() => setIncludeCourier(true)} aria-pressed={includeCourier} className={`rounded-lg px-2 py-2 text-xs font-medium transition ${includeCourier ? "bg-brand-soft text-brand-ink ring-1 ring-brand/40" : "bg-stone-50 text-stone-500 hover:bg-stone-100"}`}>Include in total</button>
                <button type="button" onClick={() => setIncludeCourier(false)} aria-pressed={!includeCourier} className={`rounded-lg px-2 py-2 text-xs font-medium transition ${!includeCourier ? "bg-brand-soft text-brand-ink ring-1 ring-brand/40" : "bg-stone-50 text-stone-500 hover:bg-stone-100"}`}>Pay upon delivery</button>
              </div>
            </div>
            <div className="flex items-end justify-between gap-3 border-t border-stone-200 pt-4">
              <span className="max-w-[150px] text-sm font-semibold text-stone-800">Estimated grand total</span>
              <span className="text-2xl font-extrabold tracking-tight text-brand-ink sm:text-[28px]">{formatLkr(totals.grandTotal)}</span>
            </div>
            <p className="text-right text-[11px] text-stone-400">Estimate only · final charges confirmed by admin</p>
          </div>

          <section className="mt-5 overflow-hidden rounded-2xl border border-amber-200/80 bg-[#fffaf0]" aria-labelledby="notice-heading">
            <div className="flex items-center gap-2.5 border-b border-amber-200/70 px-4 py-3.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-amber-800" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2"><path d="M12 9v4m0 4h.01M10.3 3.9 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <h2 id="notice-heading" className="font-bold text-amber-950">Important pre-order notices</h2>
            </div>
            <ul className="space-y-3 px-4 py-4 text-xs leading-5 text-amber-950/85 sm:text-sm sm:leading-6">
              <li className="flex gap-2.5"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" /><span>Please double-check your total charges with our admin before making any payments.</span></li>
              <li className="flex gap-2.5"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" /><span>The local courier charge is <strong>LKR 450 for packages up to 1 kg</strong>. For packages over 1 kg, an additional <strong>LKR 125 per started kg</strong> applies for the weight over 1 kg. You can either pay this in full along with your order or pay it directly upon delivery!</span></li>
              <li className="flex gap-2.5"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" /><span>Kindly note that <strong>Cash on Delivery (COD) is not available</strong>. A partial payment (or full payment) must be made to confirm and place your order.</span></li>
              <li className="flex gap-2.5"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" /><span>Delivery may take up to <strong>4–5 weeks</strong> after placing the order.</span></li>
            </ul>
          </section>

          <button type="button" onClick={copySummary} className="button-secondary mt-5 w-full" aria-live="polite">
            {copied ? (
              <><svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2"><path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round" /></svg>Copied to clipboard</>
            ) : (
              <><svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" strokeLinecap="round" /></svg>Copy Estimate Summary</>
            )}
          </button>
          <p className="mt-5 text-center text-xs leading-5 text-stone-500">To place an order, please fill out the following Google Form:</p>
          <a className="button-primary mt-2 w-full" href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer">
            Place Order via Google Form
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          {GOOGLE_FORM_URL.includes("YOUR_GOOGLE_FORM_LINK_HERE") && <p className="mt-2 text-center text-[11px] text-amber-700">The order form link is a placeholder and needs to be updated.</p>}
        </div>
      </section>

    </div>
  );
}