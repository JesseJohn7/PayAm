import Link from "next/link";

export default function Landing() {
  return (
    <main className="landing">
      <nav className="top">
        <span className="logo">PayAm</span>
        <Link className="btn" href="/pay">Open app</Link>
      </nav>

      <section className="hero">
        <div>
          <h1>Your dollars, your bills.</h1>
          <p>Buy airtime, data, light and TV in Nigeria with USDC on Stellar.</p>
          <Link className="btn" href="/pay">Pay a bill</Link>
        </div>
        <div className="slip" aria-label="Sample receipt">
          <strong>Sample receipt</strong>
          <div className="row"><span>Bill</span><span>Electricity</span></div>
          <div className="row"><span>Amount</span><span>₦5,000</span></div>
          <div className="row"><span>Paid with</span><span>USDC</span></div>
          <div className="row"><span>Network</span><span>Stellar testnet</span></div>
        </div>
      </section>

      <section className="steps">
        <div><h2>Choose a bill</h2><p>Enter the number and the amount in naira.</p></div>
        <div><h2>Approve once</h2><p>Confirm the USDC payment in your wallet.</p></div>
        <div><h2>Keep the receipt</h2><p>Check every payment on Stellar.</p></div>
      </section>
    </main>
  );
}