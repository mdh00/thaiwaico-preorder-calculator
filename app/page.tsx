"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import EstimateList from "@/components/EstimateList";
import ItemForm from "@/components/ItemForm";
import type { EstimateItem } from "@/lib/pricing";

const STORAGE_KEY = "thaiwaico-estimate-items";

export default function Home() {
  const [items, setItems] = useState<EstimateItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadSavedItems() {
      await Promise.resolve();
      if (cancelled) return;

      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed: unknown = JSON.parse(saved);
          if (Array.isArray(parsed)) setItems(parsed as EstimateItem[]);
        }
      } catch {
        try {
          window.localStorage.removeItem(STORAGE_KEY);
        } catch {
          // Storage is optional; the in-memory estimate remains available.
        }
      }
      setReady(true);
    }

    void loadSavedItems();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (ready) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        // Storage is optional; the in-memory estimate remains available.
      }
    }
  }, [items, ready]);

  function addItem(item: EstimateItem) {
    setItems((current) => [...current, item]);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      window.setTimeout(() => {
        document.getElementById("estimate")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-stone-200/70 bg-white/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a className="flex items-center gap-2.5" href="#top" aria-label="Thaiwaico home">
            <Image className="h-12 w-12 rounded-full object-cover" src="/thaiwaico_logo.png" alt="Thaiwai — Thai Merch Sri Lanka" width={64} height={64} priority />
            <span className="text-lg font-extrabold tracking-tight text-stone-900">thaiwaico<span className="text-brand-ink">.</span></span>
          </a>
          <span className="hidden rounded-full border border-brand/40 bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand-ink sm:inline-flex">GMMTV Shop Pre-Order</span>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 pb-14 pt-9 sm:px-6 sm:pt-12 lg:px-8">
        <section className="mb-8 sm:mb-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Simple, personal cost estimate
          </div>
          <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl lg:text-[42px]">GMMTV Shop Pre-Order <span className="text-brand-ink">Cost Calculator</span></h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">Estimate your total LKR cost before placing your pre-order.</p>
        </section>

        <div className="grid items-start gap-5 lg:grid-cols-[0.86fr_1.14fr] lg:gap-6">
          <ItemForm onAdd={addItem} />
          <div id="estimate" className="scroll-mt-4">
            <EstimateList items={items} onRemove={(id) => setItems((current) => current.filter((item) => item.id !== id))} onClear={() => setItems([])} />
          </div>
        </div>

        <footer className="relative mt-14 overflow-hidden rounded-[2rem] border border-[#d6efeb] bg-[#eaf8f6] text-[#173c38] shadow-xl shadow-emerald-950/5">
          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#82dbd0]/25 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-36 left-1/3 h-64 w-64 rounded-full bg-[#82dbd0]/20 blur-3xl" aria-hidden="true" />

          <div className="relative grid gap-10 px-6 py-8 sm:px-9 sm:py-10 lg:grid-cols-[1.1fr_1fr_1fr] lg:gap-12">
            <section aria-label="Thaiwaico">
              <a className="inline-flex items-center gap-3" href="#top" aria-label="Thaiwaico — back to top">
                <Image className="h-12 w-12 rounded-full object-cover" src="/thaiwaico_logo.png" alt="Thaiwai — Thai Merch Sri Lanka" width={64} height={64} priority />
                <span className="text-xl font-extrabold tracking-tight">thaiwaico<span className="text-[#397d75]">.</span></span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-6 text-[#496762]">Thai merch, made easy. Get in touch or follow along for the latest updates.</p>
              <span className="mt-5 inline-flex rounded-full border border-[#82dbd0]/60 bg-white/70 px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-[#285c56]">THAI MERCH · SRI LANKA</span>
            </section>

            <section aria-labelledby="follow-us-heading">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#397d75]">Stay connected</p>
              <h2 id="follow-us-heading" className="mt-2 text-lg font-bold text-[#173c38]">Follow us on</h2>
              <ul className="mt-4 grid grid-cols-3 gap-2">
                <li><a className="group flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl border border-[#d6eae7] bg-white/75 px-2 py-2 text-xs font-semibold text-[#385a55] transition hover:border-[#82dbd0] hover:bg-[#82dbd0] hover:text-[#123b37]" href="https://www.tiktok.com/@thaiyshop.lk?_r=1&_t=ZS-99OnKJFiC0e" target="_blank" rel="noopener noreferrer"><span className="text-base font-black">♪</span>TikTok</a></li>
                <li><a className="group flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl border border-[#d6eae7] bg-white/75 px-2 py-2 text-xs font-semibold text-[#385a55] transition hover:border-[#82dbd0] hover:bg-[#82dbd0] hover:text-[#123b37]" href="https://www.instagram.com/thaiwaico?igsi=MWJvM3R0NnVqZzZiMg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".75" fill="currentColor" /></svg>Instagram</a></li>
                <li><a className="group flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl border border-[#d6eae7] bg-white/75 px-2 py-2 text-xs font-semibold text-[#385a55] transition hover:border-[#82dbd0] hover:bg-[#82dbd0] hover:text-[#123b37]" href="https://www.facebook.com/profile.php?id=61594202542259" target="_blank" rel="noopener noreferrer"><span className="text-base font-black">f</span>Facebook</a></li>
              </ul>
            </section>

            <section aria-labelledby="contact-us-heading">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#397d75]">We are here to help</p>
              <h2 id="contact-us-heading" className="mt-2 text-lg font-bold text-[#173c38]">Contact us</h2>
              <ul className="mt-4 space-y-3">
                <li><a className="flex items-center gap-3 rounded-xl border border-[#d6eae7] bg-white/75 px-3.5 py-3 text-sm text-[#385a55] transition hover:border-[#82dbd0] hover:bg-white" href="mailto:waithaico@gmail.com"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#82dbd0]/30 text-[#245f58]" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" /></svg></span><span className="min-w-0 break-all">waithaico@gmail.com</span></a></li>
                <li><a className="flex items-center gap-3 rounded-xl border border-[#d6eae7] bg-white/75 px-3.5 py-3 text-sm text-[#385a55] transition hover:border-[#82dbd0] hover:bg-white" href="https://wa.me/94770707029" target="_blank" rel="noopener noreferrer"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#82dbd0]/30 text-[#245f58]" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8"><path d="M20 11.5a8 8 0 0 1-11.8 7l-4.2 1 1-4.1A8 8 0 1 1 20 11.5Z" strokeLinecap="round" strokeLinejoin="round" /><path d="M9 9.2c.2-.5.4-.5.7-.5h.5c.2 0 .3.1.4.4l.6 1.4c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.3-.1.5.4.7 1.1 1.4 1.8 1.8.2.1.3.1.5-.1l.6-.6c.2-.2.4-.2.6-.1l1.4.7c.2.1.3.2.3.4 0 .3-.2.8-.5 1-.3.3-.8.5-1.2.5-.4 0-1-.1-1.7-.4a8.6 8.6 0 0 1-2.7-1.8 8.2 8.2 0 0 1-1.7-2.5c-.3-.7-.4-1.3-.4-1.7 0-.4.2-.9.5-1.2Z" strokeLinecap="round" strokeLinejoin="round" /></svg></span><span>0770707029</span></a></li>
                              </ul>
            </section>
          </div>

          <div className="relative flex flex-col items-center justify-between gap-2 border-t border-[#cfe8e4] px-6 py-4 text-center text-xs text-[#65827d] sm:flex-row sm:px-9 sm:text-left">
            <p>© Thaiwaico. All rights reserved.</p>
            <p>GMMTV Shop pre-order cost calculator</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
