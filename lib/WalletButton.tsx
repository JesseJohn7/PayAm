"use client";
import { useState } from "react";
import { isConnected, requestAccess, getNetwork } from "@stellar/freighter-api";

type Props = { address: string; onChange: (address: string) => void };

export default function WalletButton({ address, onChange }: Props) {
  const [problem, setProblem] = useState("");

  async function toggle() {
    setProblem("");
    if (address) return onChange("");
    if (!(await isConnected()).isConnected) return setProblem("Install Varial");
    const access = await requestAccess();
    if (access.error) return setProblem("Try again");
    if ((await getNetwork()).network !== "TESTNET") return setProblem("Switch to Testnet");
    onChange(access.address);
  }

  const label = address ? `Disconnect ${address.slice(0, 4)}…${address.slice(-4)}` : problem || "Connect wallet";
  return <button className="btn" onClick={toggle}>{label}</button>;
}