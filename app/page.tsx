import Link from "next/link";

const STEPS = [
  ["Connect", "Link your Stellar wallet on testnet."],
  ["Choose a bill", "Airtime, data, light or TV, priced in naira."],
  ["Approve once", "See the USDC amount and confirm in your wallet."],
  ["Keep the receipt", "Download it or check the payment on Stellar."],
];

const FAQS = [
  ["Is this real money?", "No. PayAm runs on Stellar testnet with test USDC."],
  ["Will I receive airtime or light?", "Not yet. Bill delivery is simulated in this demo."],
  ["How is the price worked out?", "Your naira amount is converted using CoinGecko’s USDC rate."],
  ["Which wallet do I need?", "Varial (formerly Freighter) in a desktop browser."],
  ["Can I use my phone?", "You can browse, but wallet payment works on desktop only."],
];

const ROWS = [["Service", "PHED Light"], ["Meter", "0000 000 0000"], ["Paid with", "USDC"]];
const CTA = "inline-block rounded-full bg-[#ffd21f] px-6 py-3 font-bold text-[#14163d] transition hover:brightness-95";

export default function Landing() {
  return (
    <main className="min-h-screen bg-[#1b1f8a] text-white">
      <div className="mx-auto max-w-5xl px-5">
        <nav className="flex items-center justify-between py-5">
          <span className="text-3xl font-extrabold">PayAm</span>
          <Link className={CTA} href="/pay">Open app</Link>
        </nav>

        <section className="grid items-center gap-12 py-10 md:grid-cols-[1.3fr_1fr] md:py-16">
          <div>
            <h1 className="mb-5 text-5xl font-extrabold leading-none sm:text-7xl">Your dollars, your bills.</h1>
            <p className="mb-8 max-w-sm text-xl">Pay for airtime, data, light and TV in Nigeria with USDC on Stellar.</p>
            <Link className={CTA} href="/pay">Pay a bill</Link>
          </div>

          <div className="rounded-3xl border-b-8 border-dashed border-[#ffd21f] bg-white p-7 text-center text-[#14163d] shadow-2xl md:rotate-2">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-3xl text-white">✓</div>
            <p>Payment successful</p>
            <p className="mb-4 text-5xl font-extrabold">₦5,000</p>
            {ROWS.map(([label, value]) => (
              <div key={label} className="flex justify-between border-b border-slate-200 py-2">
                <span>{label}</span><strong>{value}</strong>
              </div>
            ))}
            <p className="mt-3 text-sm opacity-60">Sample receipt · testnet</p>
          </div>
        </section>

        <section className="py-12">
          <h2 className="mb-6 text-4xl font-extrabold">How it works</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([title, text], i) => (
              <div key={title} className="rounded-2xl bg-white/10 p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ffd21f] font-extrabold text-[#14163d]">{i + 1}</span>
                <h3 className="mb-1 mt-4 text-xl font-bold">{title}</h3>
                <p className="text-white/80">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-12">
          <h2 className="mb-4 text-4xl font-extrabold">Questions</h2>
          {FAQS.map(([q, a]) => (
            <details key={q} className="border-b border-white/20 py-4">
              <summary className="cursor-pointer text-lg font-bold">{q}</summary>
              <p className="mt-2 text-white/80">{a}</p>
            </details>
          ))}
        </section>

        <section className="py-16 text-center">
          <h2 className="mb-6 text-4xl font-extrabold">Ready to pay am?</h2>
          <Link className={CTA} href="/pay">Try the demo</Link>
        </section>
      </div>
    </main>
  );
}