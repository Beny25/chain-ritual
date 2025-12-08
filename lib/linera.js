// lib/linera.js

// Simulasi wallet sederhana (placeholder)
// Nanti diganti dengan SDK Linera proper
export async function createWallet() {
  // Generate pseudo wallet
  const address = "0x" + Math.random().toString(16).substring(2, 42);
  return { address, balance: 0 };
}

export async function requestFaucet(address) {
  // Simulasi request faucet
  // Nanti diganti fetch ke endpoint testnet Linera
  console.log(`Requesting faucet for ${address}`);
  return `Faucet requested for ${address}! (+10 $LIN simulated)`;
}

export async function queryBalance(address) {
  // Placeholder balance query
  // Nanti pake Linera SDK query-balance
  console.log(`Query balance for ${address}`);
  return Math.floor(Math.random() * 100); // simulasi saldo
}

export async function transfer(from, to, amount) {
  // Placeholder transfer
  // Nanti pakai SDK transfer
  console.log(`Transfer ${amount} from ${from} to ${to}`);
  return { success: true, from, to, amount };
}
