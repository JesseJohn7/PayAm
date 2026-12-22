"use client";
import { useState } from "react";
import Link from "next/link";
import { useRate } from "../../lib/useRate";
import WalletButton from "../../lib/WalletButton";
import { payOrder } from "../../lib/pay";
import Receipt, { ReceiptData } from "../../lib/Receipt";
import Setup from "../../lib/Setup";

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
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);

  const usdc = rate && Number(naira) > 0 ? (Number(naira) / rate).toFixed(2) : null;
  const ready = Number(usdc) > 0 && account.length >= 10;
  const digits = (v: string) => v.replace(/\D/g, "");

  function choose(next: Bill) {
    setBill(next);
    setProvider(BILLS[next].providers[0]);
    setAccount("");
    setStatus("");
  }

  function done() {
    setReceipt(null);
    setAccount("");
    setNaira("");
  }

  async function pay() {
    if (!usdc) return;
    setBusy(true);
    setStatus("Approve the payment in your wallet…");
    try {
      const hash = await payOrder(address, usdc);
      setReceipt({
        hash,
        total: `₦${Number(naira).toLocaleString()}`,
        rows: [
          ["Service", `${provider} ${bill}`],
          [BILLS[bill].field, account],
          ["Paid", `${usdc} USDC`],
          ["Date", new Date().toLocaleString()],
        ],
      });
      setStatus("");
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Payment failed");
    }
    setBusy(false);
  }

  return (
    <main>
      <nav className="top panel">
        <Link className="logo" href="/">PayAm</Link>
        <WalletButton address={address} onChange={setAddress} />
      </nav>

      <div className="panel">
        {receipt ? (
          <Receipt {...receipt} onDone={done} />
        ) : (
          <>
          {address && <Setup key={address} address={address} />}
            <div className="tabs">
              {(Object.keys(BILLS) as Bill[]).map((b) => (
                <button key={b} aria-pressed={b === bill} onClick={() => choose(b)}>{b}</button>
              ))}
            </div>

            <div className="card">
              <label>Provider
                <select value={provider} onChange={(e) => setProvider(e.target.value)}>
                  {BILLS[bill].providers.map((p) => <option key={p}>{p}</option>)}
                </select>
              </label>
              <label>{BILLS[bill].field}
                <input inputMode="numeric" value={account} onChange={(e) => setAccount(digits(e.target.value))} />
              </label>
              <label>Amount (₦)
                <input inputMode="numeric" value={naira} onChange={(e) => setNaira(digits(e.target.value))} />
              </label>
              <div className="quick">
                {["500", "1000", "2000", "5000"].map((v) => (
                  <button key={v} onClick={() => setNaira(v)}>₦{Number(v).toLocaleString()}</button>
                ))}
              </div>

              <div className="row"><span>You pay</span><strong>{usdc ?? "–"} USDC</strong></div>
              <p className="note">
                {rate ? `1 USDC = ₦${rate.toLocaleString()} (CoinGecko)` : "Waiting for the live rate…"}
              </p>

              <button className="btn" disabled={!ready || !address || busy} onClick={pay}>
                {!address ? "Connect wallet to pay" : busy ? "Processing…" : "Pay now"}
              </button>
              <p className="note" role="status">{status}</p>
            </div>
          </>
        )}
      </div>
    </main>
  );
}