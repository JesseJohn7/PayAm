"use client";

export type ReceiptData = { hash: string; total: string; rows: [string, string][] };

export default function Receipt({ hash, total, rows, onDone }: ReceiptData & { onDone: () => void }) {
  function download() {
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 460 + rows.length * 60;
    const c = canvas.getContext("2d")!;
    const text = (t: string, x: number, y: number, font: string, align: CanvasTextAlign = "center") => {
      c.font = font;
      c.textAlign = align;
      c.fillText(t, x, y);
    };

    c.fillStyle = "#fff";
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.fillStyle = "#1b1f8a";
    text("PayAm", 400, 80, "bold 48px sans-serif");
    text(total, 400, 180, "bold 72px sans-serif");
    c.fillStyle = "#11804a";
    text("Payment successful (testnet)", 400, 235, "bold 28px sans-serif");
    c.fillStyle = "#14163d";
    rows.forEach(([label, value], i) => {
      text(label, 50, 320 + i * 60, "26px sans-serif", "left");
      text(value, 750, 320 + i * 60, "bold 26px sans-serif", "right");
    });
    const y = 340 + rows.length * 60;
    text("Transaction ID", 400, y, "20px sans-serif");
    text(hash, 400, y + 30, "17px monospace");
    text("Bill delivery is simulated.", 400, y + 75, "20px sans-serif");

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `payam-${hash.slice(0, 8)}.png`;
    link.click();
  }

  return (
    <div className="card receipt">
      <div className="tick">✓</div>
      <p>Payment successful (testnet)</p>
      <h1>{total}</h1>
      {rows.map(([label, value]) => (
        <div className="row" key={label}><span>{label}</span><strong>{value}</strong></div>
      ))}
      <p className="note">Bill delivery is simulated.</p>
      <a href={`https://stellar.expert/explorer/testnet/tx/${hash}`} target="_blank">View on Stellar</a>
      <button className="btn" onClick={download}>Download receipt</button>
      <button className="plain" onClick={onDone}>Done</button>
    </div>
  );
}