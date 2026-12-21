"use client";
import { useState } from "react";
import Link from "next/link";
import { useRate } from "../../lib/useRate";
import WalletButton from "../../lib/WalletButton";
const BILLS = {
  Airtime: { providers: ["MTN", "Airtel", "Glo", "9mobile"], field: "Phone number" },
  Data: { providers: ["MTN", "Airtel", "Glo", "9mobile"], field: "Phone number" },
  Light: { providers: ["PHED", "Ikeja Electric", "Eko", "Abuja"], field: "Meter number" },
  TV: { providers: ["DStv", "GOtv", "StarTimes"], field: "Smartcard number" },
};
type Bill = keyof typeof BILLS;

export default function Pay() {
  const rate = useRate();
  const [bill, setBill] = useState<Bill>("Airtime");
  const [provider, setProvider] = useState("MTN");
  const [account, setAccount] = useState("");
  const [naira, setNaira] = useState("");
  const [review, setReview] = useState(false);

  const usdc = rate && Number(naira) > 0 ? (Number(naira) / rate).toFixed(2) : null;
  const ready = usdc !== null && account.length >= 10;
  const digits = (v: string) => v.replace(/\D/g, "");

  function choose(next: Bill) {
    setBill(next);
    setProvider(BILLS[next].providers[0]);
    setAccount("");
    setReview(false);
  }

  return (
    <main>
      <nav className="top panel">
        <Link className="logo" href="/">PayAm</Link>
        <WalletButton />
      </nav>

      <div className="panel">
        <div className="tabs">
          {(Object.keys(BILLS) as Bill[]).map((b) => (
            <button key={b} aria-pressed={b === bill} onClick={() => choose(b)}>{b}</button>
          ))}
        </div>

        <div className="card">
          <label>Provider
            <select value={provider} onChange={(e) => { setProvider(e.target.value); setReview(false); }}>
              {BILLS[bill].providers.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
          <label>{BILLS[bill].field}
            <input inputMode="numeric" value={account}
              onChange={(e) => { setAccount(digits(e.target.value)); setReview(false); }} />
          </label>
          <label>Amount (₦)
            <input inputMode="numeric" value={naira}
              onChange={(e) => { setNaira(digits(e.target.value)); setReview(false); }} />
          </label>

          <div className="row"><span>You pay</span><strong>{usdc ?? "–"} USDC</strong></div>
          <p className="note">
            {rate ? `1 USDC = ₦${rate.toLocaleString()} (CoinGecko)` : "Waiting for the live rate…"}
          </p>

          <button className="btn" disabled={!ready} onClick={() => setReview(true)}>
            Review payment
          </button>
          {review && ready && (
            <p className="note" role="status">
              {provider} {bill.toLowerCase()}: ₦{Number(naira).toLocaleString()} to {account} for {usdc} USDC.
              Wallet payment is the next step, so nothing has been charged.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}