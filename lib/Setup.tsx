"use client";
import { useCallback, useEffect, useState } from "react";
import { addUsdc } from "./pay";

type State = "ready" | "unfunded" | "no-usdc" | "empty";

export default function Setup({ address }: { address: string }) {
  const [state, setState] = useState<State>("ready");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const check = useCallback(async () => {
    const res = await fetch(`https://horizon-testnet.stellar.org/accounts/${address}`, { cache: "no-store" });
    if (res.status === 404) return setState("unfunded");
    if (!res.ok) return;
    const data = await res.json();
    const usdc = data.balances.find((b: { asset_code?: string; asset_issuer?: string }) =>
      b.asset_code === "USDC" && b.asset_issuer === "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5");
    setState(!usdc ? "no-usdc" : Number(usdc.balance) === 0 ? "empty" : "ready");
  }, [address]);

  useEffect(() => { check().catch(() => {}); }, [check]);

  async function run(action: () => Promise<unknown>) {
    setBusy(true);
    setNote("");
    try {
      await action();
      await check();
    } catch (e) {
      setNote(e instanceof Error ? e.message : "Something went wrong");
    }
    setBusy(false);
  }

  if (state === "ready") return null;

  return (
    <div className="card setup">
      <strong>One-time testnet setup</strong>
      {state === "unfunded" && (
        <button className="btn" disabled={busy} onClick={() => run(async () => {
          const r = await fetch(`https://friendbot.stellar.org/?addr=${address}`);
          if (!r.ok) throw new Error("Friendbot failed. Try again.");
        })}>{busy ? "Funding…" : "Get free test XLM"}</button>
      )}
      {state === "no-usdc" && (
        <button className="btn" disabled={busy} onClick={() => run(() => addUsdc(address))}>
          {busy ? "Waiting for approval…" : "Enable test USDC"}
        </button>
      )}
      {state === "empty" && (
        <>
          <p className="note">Copy your address, then choose USDC and Stellar Testnet at the faucet.</p>
          <button className="btn" onClick={() => navigator.clipboard.writeText(address)}>Copy address</button>
          <p><a href="https://faucet.circle.com" target="_blank">Open the USDC faucet</a></p>
          <button className="btn" disabled={busy} onClick={() => run(async () => {})}>Check again</button>
        </>
      )}
      <p className="note" role="status">{note}</p>
    </div>
  );
}