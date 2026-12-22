"use client";
import Link from "next/link";
import { useState } from "react";
import { useRate } from "../lib/useRate";

const CONTRACT = "CBSWUFPF7SP4JPCZN7EXGVH37OM4UB2Z4OFQ2URMN4AVXHBPZAU73QHH";
const EXPLORER = "https://stellar.expert/explorer/testnet";
const LINKS = [
  ["PayAm contract", `${EXPLORER}/contract/${CONTRACT}`],
  ["Test USDC", `${EXPLORER}/asset/USDC-GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5`],
  ["Sample payment", `${EXPLORER}/tx/aed483fe33bcbf3b493a183cc390b1ea7d6b72d66ac8d14c3d3ac3cf53fb788a`],
  ["GitHub", "https://github.com/JesseJohn7/PayAm"],
];
const TICKER = ["MTN airtime", "Glo data", "PHED light", "DStv", "Airtel data", "GOtv", "9mobile", "Ikeja Electric"];
const STEPS = [
  ["Connect", "Link your Varial wallet on testnet."],
  ["Pick a bill", "Airtime, data, light or TV, priced in naira."],
  ["Approve once", "One signature sends your USDC."],
  ["Keep the proof", "Download a receipt and check it on Stellar."],
];
const FAQS = [
  ["Is this real money?", "No. PayAm runs on Stellar testnet with test USDC."],
  ["Will I receive airtime or light?", "Not yet. Bill delivery is simulated in this demo."],
  ["How is the price worked out?", "Your naira amount is converted using CoinGecko’s USDC rate."],
  ["Who holds my money?", "You do, until you approve. The contract then sends it straight to the merchant."],
  ["Can I use my phone?", "You can browse, but wallet payment works on desktop only."],
];
const CTA = "inline-block rounded-full bg-[#ffd21f] px-7 py-3 font-bold text-[#14163d] transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#ffd21f]/30";

export default function Landing() {
  const rate = useRate();
  const [naira, setNaira] = useState(2000);
  const usdc = rate ? (naira / rate).toFixed(2) : "–";

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0f1147] text-white">
      <style>{`@keyframes slide { to { transform: translateX(-50%) } }`}</style>

      <nav className="sticky top-0 z-10 border-b border-white/10 bg-[#0f1147]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <span className="text-2xl font-extrabold">Pay<span className="text-[#ffd21f]">Am</span></span>
          <div className="hidden gap-8 text-sm text-white/70 sm:flex">
            <a href="#how" className="hover:text-white">How it works</a>
            <a href="#faq" className="hover:text-white">FAQs</a>
          </div>
          <Link className={CTA} href="/pay">Open app</Link>
        </div>
      </nav>

      <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-2 lg:py-24">
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#4b4ff0]/40 blur-3xl" />
        <div className="relative">
          <p className="mb-4 inline-block rounded-full border border-white/20 px-4 py-1 text-sm">Live on Stellar testnet</p>
          <h1 className="text-5xl font-extrabold leading-[0.95] sm:text-7xl">
            Your dollars.<br /><span className="text-[#ffd21f]">Your bills.</span>
          </h1>
          <p className="my-7 max-w-md text-lg text-white/75">
            Spend USDC on airtime, data, light and TV in Nigeria, without cashing out to naira first.
          </p>
          <Link className={CTA} href="/pay">Pay am now →</Link>
        </div>

        <div className="relative rounded-[2rem] bg-white p-7 text-[#14163d] shadow-2xl shadow-black/40 lg:rotate-1">
          <p className="font-bold">What will it cost?</p>
          <p className="mt-3 text-6xl font-extrabold">₦{naira.toLocaleString()}</p>
          <input
            type="range" min={500} max={20000} step={500} value={naira}
            onChange={(e) => setNaira(Number(e.target.value))}
            aria-label="Bill amount in naira"
            className="my-6 w-full accent-[#1b1f8a]"
          />
          <div className="flex items-center justify-between rounded-2xl bg-[#ffd21f] p-4">
            <span className="font-bold">You pay</span>
            <span className="text-3xl font-extrabold">{usdc} USDC</span>
          </div>
          <p className="mt-3 text-sm opacity-60">
            {rate ? `Live rate: 1 USDC = ₦${rate.toLocaleString()}` : "Getting the live rate…"}
          </p>
        </div>
      </section>

      <div className="overflow-hidden bg-[#ffd21f] py-3 font-extrabold text-[#14163d]">
        <div className="flex w-max animate-[slide_25s_linear_infinite] motion-reduce:animate-none">
          {[...TICKER, ...TICKER].map((t, i) => <span key={i} className="whitespace-nowrap px-6">{t} ✦</span>)}
        </div>
      </div>

      <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
        <h2 className="mb-10 text-4xl font-extrabold sm:text-5xl">Four taps. Done.</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10">
              <span className="text-5xl font-extrabold text-[#ffd21f]">0{i + 1}</span>
              <h3 className="mb-1 mt-6 text-xl font-bold">{title}</h3>
              <p className="text-white/70">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-extrabold sm:text-5xl">Proof, not screenshots.</h2>
          <p className="mt-5 max-w-md text-lg text-white/70">
            Every payment has a transaction anyone can check on Stellar.
          </p>
        </div>
        <div className="mx-auto w-full max-w-xs border-b-8 border-dashed border-[#ffd21f] bg-white p-7 text-center text-[#14163d] shadow-2xl md:-rotate-3">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-2xl text-white">✓</div>
          <p>Payment successful</p>
          <p className="my-2 text-4xl font-extrabold">₦5,000</p>
          <p className="text-sm">PHED Light · Meter 0000 000 0000</p>
          <p className="mt-4 text-xs opacity-60">Sample receipt · testnet</p>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-5 pb-20">
        <h2 className="mb-6 text-center text-4xl font-extrabold">Questions</h2>
        {FAQS.map(([q, a]) => (
          <details key={q} className="mb-3 rounded-2xl bg-white/5 p-5">
            <summary className="cursor-pointer font-bold">{q}</summary>
            <p className="mt-3 text-white/70">{a}</p>
          </details>
        ))}
      </section>

            <section className="px-5 py-16 text-center">
        <p className="text-3xl font-extrabold">Ready to pay am?</p>
        <Link className={`${CTA} mt-5`} href="/pay">Try the demo</Link>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 md:flex-row md:justify-between">
          <p className="max-w-sm text-sm text-white/60">
            Bill payments with USDC on Stellar. Built for Stellar Hacks: Full Orbit.
            Testnet only: the USDC here is test money, not real money.
          </p>
          <div className="flex min-w-0 flex-col gap-4">
            {[
              ["PayAm contract", CONTRACT],
              ["Testnet USDC", "CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA"],
            ].map(([name, id]) => (
              <a key={id} href={`${EXPLORER}/contract/${id}`} target="_blank" rel="noreferrer" className="group block">
                <span className="block text-sm font-bold group-hover:text-[#ffd21f]">{name} ↗</span>
                <span className="block break-all font-mono text-xs text-white/50">{id}</span>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}