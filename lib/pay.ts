import {
  Address, Asset, BASE_FEE, Contract, Networks, Operation,
  TransactionBuilder, nativeToScVal, rpc,
} from "@stellar/stellar-sdk";
import { signTransaction } from "@stellar/freighter-api";

const server = new rpc.Server("https://soroban-testnet.stellar.org");
const USDC_ISSUER = "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5";

export async function payOrder(address: string, usdc: string) {
  const contract = new Contract(process.env.NEXT_PUBLIC_CONTRACT_ID!);
  const orderId = crypto.getRandomValues(new Uint8Array(32));
  const amount = BigInt(Math.round(Number(usdc) * 10_000_000));

  const tx = new TransactionBuilder(await server.getAccount(address), {
    fee: BASE_FEE,
    networkPassphrase: Networks.TESTNET,
  })
    .addOperation(contract.call("pay", new Address(address).toScVal(),
      nativeToScVal(orderId), nativeToScVal(amount, { type: "i128" })))
    .setTimeout(180)
    .build();

  const prepared = await server.prepareTransaction(tx);
  return signAndSend(prepared.toXDR(), address);
}

export async function addUsdc(address: string) {
  const tx = new TransactionBuilder(await server.getAccount(address), {
    fee: BASE_FEE,
    networkPassphrase: Networks.TESTNET,
  })
    .addOperation(Operation.changeTrust({ asset: new Asset("USDC", USDC_ISSUER) }))
    .setTimeout(180)
    .build();

  await signAndSend(tx.toXDR(), address);
}

async function signAndSend(xdr: string, address: string) {
  const signed = await signTransaction(xdr, { networkPassphrase: Networks.TESTNET, address });
  if (signed.error) throw new Error("Signing was cancelled");

  const sent = await server.sendTransaction(
    TransactionBuilder.fromXDR(signed.signedTxXdr, Networks.TESTNET)
  );
  if (sent.status !== "PENDING") throw new Error("Network did not accept the transaction");

  const result = await server.pollTransaction(sent.hash, { attempts: 30 });
  if (result.status !== "SUCCESS") throw new Error(`Not confirmed. Check transaction ${sent.hash}`);
  return sent.hash;
}