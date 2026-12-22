"use client";
import { useEffect, useState } from "react";
import { isConnected, requestAccess, getAddress, getNetwork } from "@stellar/freighter-api";

type Props = { address: string; onChange: (address: string) => void };
const KEY = "payam-wallet";

export default function WalletButton({ address, onChange }: Props) {
  const [note, setNote] = useState("");
  const [open, setOpen] = useState(false);

  // Reconnect after a refresh, unless the user disconnected
  useEffect(() => {
    if (localStorage.getItem(KEY) !== "on") return;
    getAddress().then((r) => r.address && onChange(r.address)).catch(() => {});
  }, [onChange]);

  async function connect() {
    setNote("Connecting…");
    if (!(await isConnected()).isConnected) return setNote("Install Varial");
    const access = await requestAccess();
    if (access.error) return setNote("Try again");
    if ((await getNetwork()).network !== "TESTNET") return setNote("Switch to Testnet");
    localStorage.setItem(KEY, "on");
    onChange(access.address);
    setNote("");
  }

  function disconnect() {
    localStorage.removeItem(KEY);
    setOpen(false);
    onChange("");
  }

  if (!address) return <button className="btn" onClick={connect}>{note || "Connect wallet"}</button>;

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