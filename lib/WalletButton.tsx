"use client";
import { useState } from "react";
import { isConnected, requestAccess, getNetwork } from "@stellar/freighter-api";

export default function WalletButton() {
  const [label, setLabel] = useState("Connect wallet");

  async function connect() {
    const found = await isConnected();
    if (!found.isConnected) return setLabel("Install Varial");
    const { address, error } = await requestAccess();
    if (error) return setLabel("Try again");
    const { network } = await getNetwork();
    if (network !== "TESTNET") return setLabel("Switch to Testnet");
    setLabel(`${address.slice(0, 4)}…${address.slice(-4)}`);
  }

  return <button className="btn" onClick={connect}>{label}</button>;
}