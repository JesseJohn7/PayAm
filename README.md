# PayAm: your dollars, your bills

Pay Nigerian bills (airtime, data, electricity, TV) with USDC on Stellar.

Built during Stellar Hacks: Full Orbit (December 2026).

- **Live demo (testnet):** https://payam-eta.vercel.app
- **Contract:** [`CBSWUFPF7SP4JPCZN7EXGVH37OM4UB2Z4OFQ2URMN4AVXHBPZAU73QHH`](https://lab.stellar.org/r/testnet/contract/CBSWUFPF7SP4JPCZN7EXGVH37OM4UB2Z4OFQ2URMN4AVXHBPZAU73QHH)
- **Deploy transaction:** [b47b865b…](https://stellar.expert/explorer/testnet/tx/b47b865b7b7302caffec453e4446c32f7ba129c6260e8e17a82fc1cfdaf446e2)
- **Sample payment:** [aed483fe…](https://stellar.expert/explorer/testnet/tx/aed483fe33bcbf3b493a183cc390b1ea7d6b72d66ac8d14c3d3ac3cf53fb788a)

## Who it is for

People in Nigeria who hold or earn stablecoins and want to spend them on everyday bills without first cashing out to naira.

## How it works

1. Connect a Stellar wallet.
2. Choose a bill, provider, number and naira amount.
3. PayAm converts naira to USDC using the CoinGecko rate, refreshed every 60 seconds.
4. You approve the payment. The contract sends the USDC to the merchant and emits a `Paid` event.
5. You get a receipt with a transaction link, which you can download.

## What is real and what is not

| Feature | Status |
|---|---|
| USDC payment through the Soroban contract | Working on testnet |
| Wallet connect, receipt, live exchange rate | Working |
| Airtime, data, electricity and TV delivery | **Simulated. No provider is called and nothing is delivered** |
| Server-side check of the amount paid | **Not built** |
| Link between the on-chain order and the bill details | **Not built. The order ID is random** |
| Refunds | **Not built** |
| Mobile browser wallet support | **Not supported. Use desktop** |

The contract accepts any amount above zero, so a real service must verify the amount before delivering.

## How to run

Requires Node.js 20.9 or later.

```bash
npm install
```

Create `.env.local`:

```
NEXT_PUBLIC_CONTRACT_ID=CBSWUFPF7SP4JPCZN7EXGVH37OM4UB2Z4OFQ2URMN4AVXHBPZAU73QHH
```

Start the demo:

```bash
npm run dev
```

Open http://localhost:3000.

## Test wallet setup

1. Install [Varial](https://varialwallet.com) (formerly Freighter) and switch it to Testnet.
2. Fund your account with Friendbot.
3. Add a trustline for USDC, issuer `GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5`. You can do this in the wallet's add-asset screen or with a Change Trust operation in [Stellar Lab](https://lab.stellar.org).
4. Get test USDC from [faucet.circle.com](https://faucet.circle.com) (choose Stellar Testnet).

## Contract

Source: `contracts/contracts/payam/src/lib.rs`

| Function | What it does |
|---|---|
| `__constructor(token, merchant)` | Sets the accepted token and the receiving account |
| `pay(payer, order_id, amount)` | Requires the payer's authorization, transfers the token, rejects a repeated order ID |

Errors: `AlreadyPaid` (1), `InvalidAmount` (2).

Test and build (needs Rust, the `wasm32v1-none` target and the Stellar CLI):

```bash
cd contracts
cargo test
stellar contract build
```

The test covers a successful payment and a rejected second payment.

## Project layout

```
app/                 landing page and /pay screen
lib/                 wallet button, payment, exchange rate, receipt
contracts/           Soroban contract and test
```

## Next steps

- Verify each payment on a server before delivering
- Connect a licensed bill provider
- Family link: share a bill for someone else to pay
- Mobile wallet support