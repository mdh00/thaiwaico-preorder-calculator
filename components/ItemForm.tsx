"use client";

import { useState, type FormEvent } from "react";
import type { EstimateItem } from "@/lib/pricing";

type ItemFormProps = {
  onAdd: (item: EstimateItem) => void;
};

let fallbackIdSequence = 0;

function createItemId(): string {
  if (typeof globalThis.crypto?.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }

  fallbackIdSequence += 1;
  return `item-${Date.now()}-${fallbackIdSequence}`;
}

export default function ItemForm({ onAdd }: ItemFormProps) {
  const [name, setName] = useState("");
  const [priceThb, setPriceThb] = useState("");
  const [weightGrams, setWeightGrams] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [feedback, setFeedback] = useState<{ type: "error" | "success"; message: string } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsedPrice = Number(priceThb);
    const parsedWeight = Number(weightGrams);
    const parsedQuantity = Number(quantity);

    if (
      !name.trim() ||
      !Number.isInteger(parsedPrice) ||
      parsedPrice <= 0 ||
      !Number.isInteger(parsedWeight) ||
      parsedWeight <= 0 ||
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity < 1
    ) {
      setFeedback({
        type: "error",
        message: "Enter a product name and positive whole numbers for price, weight, and quantity.",
      });
      return;
    }

    try {
      onAdd({
        id: createItemId(),
        name: name.trim(),
        priceThb: parsedPrice,
        weightGrams: parsedWeight,
        quantity: parsedQuantity,
      });
    } catch (error) {
      console.error("Unable to add estimate item:", error);
      setFeedback({ type: "error", message: "The item could not be added. Please try again." });
      return;
    }

    setFeedback({ type: "success", message: `${name.trim()} added to your estimate.` });
    setName("");
    setPriceThb("");
    setWeightGrams("");
    setQuantity("1");
  }

  const inputClass = "mt-2 h-12 w-full rounded-xl border border-stone-200 bg-white px-3.5 text-[15px] text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-brand focus:ring-4 focus:ring-brand/25";
  const labelClass = "block text-sm font-semibold text-stone-700";

  return (
    <section className="panel p-5 sm:p-7" aria-labelledby="add-item-heading">
      <div className="mb-6 flex items-start gap-3">
        <span className="icon-tile" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
        </span>
        <div>
          <p className="eyebrow">Build your estimate</p>
          <h2 id="add-item-heading" className="mt-1 text-xl font-bold tracking-tight text-stone-900">Add an item</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <label className={labelClass}>
          Product name
          <input className={inputClass} type="text" placeholder="e.g. Ticket to Heaven Novel" value={name} onChange={(event) => { setName(event.target.value); setFeedback(null); }} required maxLength={100} />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className={labelClass}>
            Price <span className="font-normal text-stone-500">(THB)</span>
            <input className={inputClass} type="number" inputMode="numeric" min="1" step="1" placeholder="e.g. 500" value={priceThb} onChange={(event) => { setPriceThb(event.target.value); setFeedback(null); }} required />
          </label>
          <label className={labelClass}>
            Weight <span className="font-normal text-stone-500">(g)</span>
            <input className={inputClass} type="number" inputMode="numeric" min="1" step="1" placeholder="e.g. 400" value={weightGrams} onChange={(event) => { setWeightGrams(event.target.value); setFeedback(null); }} required />
          </label>
        </div>

        <label className={labelClass}>
          Quantity
          <input className={inputClass} type="number" inputMode="numeric" min="1" step="1" value={quantity} onChange={(event) => { setQuantity(event.target.value); setFeedback(null); }} required />
        </label>

        <button className="button-primary mt-2 w-full" type="submit">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
          Add to Estimate
        </button>
        {feedback && (
          <p className={`rounded-xl px-3 py-2 text-sm font-medium ${feedback.type === "error" ? "bg-rose-50 text-rose-800" : "bg-brand-soft text-brand-ink"}`} role={feedback.type === "error" ? "alert" : "status"}>
            {feedback.message}{feedback.type === "success" && <> <a className="font-bold underline underline-offset-2" href="#estimate">View estimate</a></>}
          </p>
        )}
      </form>

      <div className="mt-6 rounded-2xl bg-brand-soft p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-stone-800">
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-brand-ink" stroke="currentColor" strokeWidth="1.8"><path d="M12 3 4 7v5c0 5 3.4 8 8 9 4.6-1 8-4 8-9V7l-8-4Z" /><path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Need a weight estimate?
        </div>
          <p className="mt-2 text-xs leading-5 text-stone-600">Where to find the weight? Add the product to your cart on the GMMTV Shop website — you can see the weight listed in your cart.</p>
      </div>
    </section>
  );
}