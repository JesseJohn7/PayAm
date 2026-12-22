"use client";
import { useCallback, useEffect, useState } from "react";
import { addUsdc } from "./pay";

type State = "ready" | "unfunded" | "no-usdc" | "empty";
type Balance = { asset_code?: string; asset_issuer?: string; balance: string };

const ISSUER = "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5";
const BUTTON =
  "mt-3 w-full cursor-pointer rounded-full bg-[#ffd21f] px-5 py-3 font-bold text-[#14163d] disabled:opacity-50";

export default function Setup({ address }: { address: string }) {
  const [state, setState] = useState<State>("ready");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const check = useCallback(async () => {
    const res = await fetch(`https://horizon-testnet.stellar.org/accounts/${address}`, { cache: "no-store" });
    if (res.status === 404) return setState("unfunded");
    if (!res.ok) return;
    const data: { balances: Balance[] } = await res.json();
    const usdc = data.balances.find((b) => b.asset_code === "USDC" && b.asset_issuer === ISSUER);
    setState(!usdc ? "no-usdc" : Number(usdc.balance) === 0 ? "empty" : "ready");
  }, [address]);

  useEffect(() => {
    check().catch(() => {});
  }, [check]);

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

  async function fund() {
    const res = await fetch(`https://friendbot.stellar.org/?addr=${address}`);
    if (!res.ok) throw new Error("Friendbot failed. Try again.");
  }

  if (state === "ready") return null;

  return (
    <div className="mb-4 rounded-3xl bg-white p-5 text-[#14163d]">
      <strong>One-time testnet setup</strong>

      {state === "unfunded" && (
        <button className={BUTTON} disabled={busy} onClick={() => run(fund)}>
          {busy ? "Funding…" : "Get free test XLM"}
        </button>
      )}

      {state === "no-usdc" && (
        <button className={BUTTON} disabled={busy} onClick={() => run(() => addUsdc(address))}>
          {busy ? "Waiting for approval…" : "Enable test USDC"}
        </button>
      )}

      {state === "empty" && (
        <>
          <p className="mt-2 text-sm">Copy your address, then choose USDC and Stellar Testnet at the faucet.</p>
          <button className={BUTTON} onClick={() => navigator.clipboard.writeText(address)}>
            Copy address
          </button>
          <a className="mt-3 block text-center underline" href="https://faucet.circle.com" target="_blank">
            Open the USDC faucet
          </a>
          <button className={BUTTON} disabled={busy} onClick={() => run(async () => {})}>
            {busy ? "Checking…" : "Check again"}
          </button>
        </>
      )}

      <p className="mt-2 text-sm" role="status">{note}</p>
    </div>
  );
}