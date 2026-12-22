"use client";
import { useState } from "react";
import Link from "next/link";
import { useRate } from "../../lib/useRate";
import WalletButton from "../../lib/WalletButton";
import { payOrder, addUsdc } from "../../lib/pay";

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
  const [receipt, setReceipt] = useState<{ hash: string; text: string } | null>(null);

  const usdc = rate && Number(naira) > 0 ? (Number(naira) / rate).toFixed(2) : null;
  const ready = Number(usdc) > 0 && account.length >= 10;
  const digits = (v: string) => v.replace(/\D/g, "");

  function choose(next: Bill) {
    setBill(next);
    setProvider(BILLS[next].providers[0]);
    setAccount("");
    setReceipt(null);
    setStatus("");
  }

  async function pay() {
    if (!usdc) return;
    setBusy(true);
    setReceipt(null);
    setStatus("Approve the payment in your wallet…");
    try {
      const text = `${provider} ${bill}: ₦${naira} for ${usdc} USDC to ${account}`;
      const hash = await payOrder(address, usdc);
      setReceipt({ hash, text });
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
        {address && (
            <button className="btn" onClick={() =>
              addUsdc(address)
                .then(() => setStatus("USDC added. Now get it from the faucet."))
                .catch((e) => setStatus(e.message))
            }>
              Enable test USDC
            </button>
          )}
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

          <div className="row"><span>You pay</span><strong>{usdc ?? "–"} USDC</strong></div>
          <p className="note">
            {rate ? `1 USDC = ₦${rate.toLocaleString()} (CoinGecko)` : "Waiting for the live rate…"}
          </p>

          <button className="btn" disabled={!ready || !address || busy} onClick={pay}>
            {!address ? "Connect wallet to pay" : busy ? "Paying…" : "Pay now"}
          </button>
          <p className="note" role="status">{status}</p>

          {receipt && (
            <div className="note">
              <strong>Payment confirmed (testnet)</strong>
              <p>{receipt.text}</p>
              <p>Bill delivery is simulated.</p>
              <a href={`https://stellar.expert/explorer/testnet/tx/${receipt.hash}`} target="_blank">View transaction</a>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}