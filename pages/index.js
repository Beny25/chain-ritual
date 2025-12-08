import { useState } from "react";
import WalletCard from "../components/WalletCard";
import FaucetButton from "../components/FaucetButton";

export default function Home() {
  const [wallet, setWallet] = useState(null);

  const createWallet = async () => {
    // Panggil helper dari lib/linera.js
    const newWallet = await fetch("/api/create-wallet").then(res => res.json());
    setWallet(newWallet);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Chain-Ritual MiniApp</h1>
      <p>Interact with Linera testnet without terminal!</p>

      {!wallet && (
        <button onClick={createWallet} style={{ padding: "0.5rem 1rem" }}>
          Create Wallet
        </button>
      )}

      {wallet && (
        <>
          <WalletCard wallet={wallet} />
          <FaucetButton wallet={wallet} />
        </>
      )}
    </div>
  );
}
