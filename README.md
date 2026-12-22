# PayAm: your dollars, your bills

![PayAm: your dollars, your bills](public/payam.png)

**Live (Stellar testnet):** https://payam-eta.vercel.app

**PayAm** lets you pay Nigerian bills (airtime, data, light, TV) with USDC on Stellar, without cashing out to naira first:

- **Priced in naira, paid in USDC.** Type the bill amount in naira and see the USDC cost at CoinGecko's rate, refreshed every 60 seconds.
- **One approval per bill.** The Soroban contract moves your USDC straight to the merchant. It never holds a balance.
- **No double charging on an order.** The contract rejects an order ID that has already been paid.
- **Proof you can check.** Every payment has a transaction on Stellar and a downloadable receipt.
- **Guided testnet setup.** The app helps you get test XLM, add the USDC trustline and find the faucet.

Built during **Stellar Hacks: Full Orbit** (December 2026).

> Bill delivery is **simulated**. No provider is called and nothing is delivered. See [Honest status](#honest-status).

| | |
| --- | --- |
| PayAm contract (testnet) | [`CBSWUFPF7SP4JPCZN7EXGVH37OM4UB2Z4OFQ2URMN4AVXHBPZAU73QHH`](https://stellar.expert/explorer/testnet/contract/CBSWUFPF7SP4JPCZN7EXGVH37OM4UB2Z4OFQ2URMN4AVXHBPZAU73QHH) |
| Testnet USDC contract | [`CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA`](https://stellar.expert/explorer/testnet/contract/CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA) |
| Deploy transaction | [b47b865b…](https://stellar.expert/explorer/testnet/tx/b47b865b7b7302caffec453e4446c32f7ba129c6260e8e17a82fc1cfdaf446e2) |
| Sample payment | [aed483fe…](https://stellar.expert/explorer/testnet/tx/aed483fe33bcbf3b493a183cc390b1ea7d6b72d66ac8d14c3d3ac3cf53fb788a) |

## Who it's for

People in Nigeria who hold or earn stablecoins, such as freelancers and remote workers, and want to spend them on everyday bills. Today that usually means converting to naira first and then paying. PayAm makes it one step.

Why Stellar: USDC is issued natively, payments confirm in seconds, and fees are a fraction of a cent, so a ₦500 airtime top-up still makes sense.

## How it works

```mermaid
sequenceDiagram
    participant U as You
    participant P as PayAm web app
    participant R as CoinGecko
    participant W as Varial wallet
    participant C as PayAm contract
    participant T as USDC token
    participant M as Merchant

    P->>R: get USDC/NGN rate
    U->>P: pick bill, provider, number, naira amount
    P->>P: convert to USDC, create random order ID
    P->>W: request signature
    U->>W: approve
    P->>C: pay(payer, order_id, amount)
    C->>C: check authorization, amount and order ID
    C->>T: transfer(payer, merchant, amount)
    T->>M: USDC arrives
    Note over C: stores the order and emits a Paid event
    P->>U: receipt with transaction link
```

## What's in the repo

| Path | What it is |
| --- | --- |
| `contracts/contracts/payam` | The Soroban contract (Rust, `soroban-sdk` 30) and its test |
| `app` | Landing page and `/pay` screen (Next.js 16, React 19, Tailwind 4) |
| `lib` | Wallet button, testnet setup, payment, exchange rate and receipt (`@stellar/stellar-sdk`, `@stellar/freighter-api`) |

## How to run

Requirements: Node.js 20.9 or later, and a desktop browser with the [Varial](https://varialwallet.com) wallet (formerly Freighter) set to Testnet.

```bash
git clone https://github.com/JesseJohn7/PayAm
cd PayAm
npm install
echo "NEXT_PUBLIC_CONTRACT_ID=CBSWUFPF7SP4JPCZN7EXGVH37OM4UB2Z4OFQ2URMN4AVXHBPZAU73QHH" > .env.local
npm run dev
```

Open http://localhost:3000, then:

1. Click **Open app**, then **Connect wallet**.
2. Follow **One-time testnet setup**: get free test XLM, enable test USDC, then get USDC from [faucet.circle.com](https://faucet.circle.com) (choose Stellar Testnet).
3. Choose a bill, enter any made-up number of at least 10 digits and an amount, then click **Pay now** and approve.
4. Download the receipt or open the transaction on Stellar.

**Contract test and build** (needs Rust, the `wasm32v1-none` target and the [Stellar CLI](https://developers.stellar.org/docs/tools/cli)):

```bash
cd contracts
cargo test
stellar contract build
```

The test covers a successful payment and a rejected repeat payment.

## Contract API

| Function | Who | What it does |
| --- | --- | --- |
| `__constructor(token, merchant)` | deployer | Sets the accepted token and the receiving account |
| `pay(payer, order_id, amount)` | payer | Requires the payer's authorization, transfers the token to the merchant, records the order |

Errors: `AlreadyPaid 1`, `InvalidAmount 2`. Event: `Paid` (order ID, payer, amount).

## Honest status

Working on testnet: wallet connect, one-time setup, live exchange rate, USDC payment through the contract, and receipts.

Not done yet:

- **Airtime, data, electricity and TV delivery is simulated.**
- **No server-side check of the amount.** The contract accepts any amount above zero, so a real service must verify it before delivering.
- **The order ID is random** and is not linked to the bill details.
- **No refunds.**
- **Desktop only** for wallet payments.
- **Testnet only and not audited.** It must not hold or move real money.

## Next steps

- Verify each payment on a server before delivering
- Connect a licensed bill provider
- Family link: share a bill for someone else to pay
- Mobile wallet support

## Credits

Font: Bricolage Grotesque (Google Fonts). Exchange rate: CoinGecko. Test USDC: Circle's faucet.