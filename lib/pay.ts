import { Address, BASE_FEE, Contract, Networks, TransactionBuilder, nativeToScVal, rpc } from "@stellar/stellar-sdk";
import { signTransaction } from "@stellar/freighter-api";

const server = new rpc.Server("https://soroban-testnet.stellar.org");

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
  const signed = await signTransaction(prepared.toXDR(), { networkPassphrase: Networks.TESTNET, address });
  if (signed.error) throw new Error("Signing was cancelled");

  const sent = await server.sendTransaction(TransactionBuilder.fromXDR(signed.signedTxXdr, Networks.TESTNET));
  if (sent.status !== "PENDING") throw new Error("Network did not accept the payment");
  const result = await server.pollTransaction(sent.hash, { attempts: 30 });
  if (result.status !== "SUCCESS") throw new Error(`Not confirmed. Check transaction ${sent.hash}`);
  return sent.hash;
}

export async function addUsdc(address: string) {
  const usdc = new Asset("USDC", "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5");
  const tx = new TransactionBuilder(await server.getAccount(address), {
    fee: BASE_FEE,
    networkPassphrase: Networks.TESTNET,
  })
    .addOperation(Operation.changeTrust({ asset: usdc }))
    .setTimeout(180)
    .build();

  const signed = await signTransaction(tx.toXDR(), { networkPassphrase: Networks.TESTNET, address });
  if (signed.error) throw new Error("Signing was cancelled");
  const sent = await server.sendTransaction(TransactionBuilder.fromXDR(signed.signedTxXdr, Networks.TESTNET));
  if (sent.status !== "PENDING") throw new Error("Could not add USDC");
  const result = await server.pollTransaction(sent.hash, { attempts: 30 });
  if (result.status !== "SUCCESS") throw new Error("USDC was not added");
}