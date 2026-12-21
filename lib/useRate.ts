"use client";
import { useEffect, useState } from "react";

const URL = "https://api.coingecko.com/api/v3/simple/price?ids=usd-coin&vs_currencies=ngn";

export function useRate() {
  const [rate, setRate] = useState<number | null>(null);
  useEffect(() => {
    const load = () =>
      fetch(URL)
        .then((r) => r.json())
        .then((d) => setRate(d?.["usd-coin"]?.ngn ?? null))
        .catch(() => setRate(null));
    load();
    const timer = setInterval(load, 60_000);
    return () => clearInterval(timer);
  }, []);
  return rate;
}