// pages/index.js
import { useState } from "react";
import { createWallet, queryBalance, requestFaucet } from "../lib/linera";

export default function Home() {
  const [wallet, setWallet] = useState(null);
  const [balance, setBalance] = useState(null);
  const [faucetMsg, setFaucetMsg] = useState("");

  const handleCreateWallet = async () => {
    const newWallet = await createWallet();
    setWallet(newWallet);
    const bal = await queryBalance(newWallet.address);
    setBalance(bal);
  };

  const handleFaucet = async () => {
    if (!wallet) return;
    const msg = await requestFaucet(wallet.address);
    setFaucetMsg(msg);
    const bal = await queryBalance(wallet.address);
    setBalance(bal);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Mini Linera Wallet</h1>
      <button onClick={handleCreateWallet}>Create Wallet</button>

      {wallet && (
        <div style={{ marginTop: "1rem", padding: "1rem", border: "1px solid #ccc" }}>
          <p><strong>Address:</strong> {wallet.address}</p>
          <p><strong>Balance:</strong> {balance}</p>
          <button onClick={handleFaucet}>Request Faucet</button>
          {faucetMsg && <p>{faucetMsg}</p>}
        </div>
      )}
    </div>
  );
}
