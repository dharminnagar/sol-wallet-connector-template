"use client";

import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useEffect, useState } from "react";

export default function Home() {
  const { publicKey } = useWallet();
  const { connection } = useConnection();
  const { connected } = useWallet();

  const [balance, setBalance] = useState<number>(0);

useEffect(() => {
  if (publicKey) {
    (async function getBalanceEvery10Seconds() {
      const newBalance = await connection.getBalance(publicKey);
      setBalance(newBalance / LAMPORTS_PER_SOL);
      setTimeout(getBalanceEvery10Seconds, 10000);
    })();
  }
}, [publicKey, connection, balance]);

  return (
    <main className="flex items-center justify-center min-h-screen">
      <div className="border hover:border-slate-900 rounded">
        <WalletMultiButton style={{}} />

        {connected && (
          <div className="p-4">
            <h1 className="text-2xl font-bold">Connected</h1>
            <p>Wallet Address: {publicKey?.toBase58()}</p>
          </div>
        )}
        {!connected && (
          <div className="p-4">
            <h1 className="text-2xl font-bold">Not Connected</h1>
          </div>
        )}

        {connected && (
          <div className="p-4">
            <h1 className="text-2xl font-bold">Balance</h1>
            <p>{balance} SOL</p>
          </div>
        )}
      </div>
    </main>
  );
}