"use client";

export type ReceiptData = { hash: string; rows: [string, string][] };

export default function Receipt({ hash, rows }: ReceiptData) {
  function download() {
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 340 + rows.length * 60;
    const c = canvas.getContext("2d")!;

    c.fillStyle = "#fff";
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.fillStyle = "#1b1f8a";
    c.fillRect(0, 0, canvas.width, 130);
    c.fillStyle = "#ffd21f";
    c.font = "bold 48px sans-serif";
    c.fillText("PayAm", 40, 82);

    c.fillStyle = "#14163d";
    c.font = "bold 30px sans-serif";
    c.fillText("Payment confirmed (testnet)", 40, 190);

    c.font = "26px sans-serif";
    rows.forEach(([label, value], i) => {
      const y = 250 + i * 60;
      c.textAlign = "left";
      c.fillText(label, 40, y);
      c.textAlign = "right";
      c.fillText(value, 760, y);
    });

    c.textAlign = "left";
    c.font = "18px monospace";
    const y = 260 + rows.length * 60;
    c.fillText("Transaction:", 40, y);
    c.fillText(hash, 40, y + 30);
    c.fillText("Bill delivery is simulated.", 40, y + 60);

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `payam-${hash.slice(0, 8)}.png`;
    link.click();
  }

  return (
    <div className="note">
      <strong>Payment confirmed (testnet)</strong>
      {rows.map(([label, value]) => (
        <div className="row" key={label}><span>{label}</span><span>{value}</span></div>
      ))}
      <p>Bill delivery is simulated.</p>
      <a href={`https://stellar.expert/explorer/testnet/tx/${hash}`} target="_blank">View transaction</a>
      <button className="btn" onClick={download}>Download receipt</button>
    </div>
  );
}