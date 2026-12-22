"use client";
import { useEffect, useState } from "react";
import { isConnected, requestAccess, getAddress, getNetwork } from "@stellar/freighter-api";

type Props = { address: string; onChange: (address: string) => void };
const KEY = "payam-wallet";

// The extension can be slow to respond, so check a few times before giving up
async function findWallet() {
  for (let i = 0; i < 3; i++) {
    if ((await isConnected()).isConnected) return true;
    await new Promise((r) => setTimeout(r, 700));
  }
  return false;
}

export default function WalletButton({ address, onChange }: Props) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(KEY) !== "on") return;
    setBusy(true);
    findWallet()
      .then(async (found) => {
        if (!found) return;
        const { address } = await getAddress();
        if (address) onChange(address);
      })
      .catch(() => {})
      .finally(() => setBusy(false));
  }, [onChange]);

  async function connect() {
    setBusy(true);
    setProblem("");
    try {
      if (!(await findWallet())) return setProblem("missing");
      const access = await requestAccess();
      if (access.error) return setProblem("Connection was cancelled.");
      if ((await getNetwork()).network !== "TESTNET") return setProblem("Switch your wallet to Testnet.");
      localStorage.setItem(KEY, "on");
      onChange(access.address);
    } catch {
      setProblem("Could not connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function disconnect() {
    localStorage.removeItem(KEY);
    setOpen(false);
    onChange("");
  }

  if (!address) {
    return (
      <div className="wallet">
        <button className="btn" onClick={connect} disabled={busy}>
          {busy ? <><span className="spin" /> Connecting…</> : "Connect wallet"}
        </button>
        {problem && !busy && (
          <div className="menu" role="alert">
            {problem === "missing" ? (
              <small>No wallet found. On a computer, <a href="https://varialwallet.com" target="_blank">get Varial</a>, then refresh.</small>
            ) : (
              <small>{problem}</small>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="wallet">
      <button className="chip" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="dot" /> {address.slice(0, 4)}…{address.slice(-4)} ▾
      </button>
      {open && (
        <div className="menu">
          <small>Connected on Testnet</small>
          <button onClick={() => navigator.clipboard.writeText(address)}>Copy address</button>
          <button className="danger" onClick={disconnect}>Disconnect</button>
        </div>
      )}
    </div>
  );
}