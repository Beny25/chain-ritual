"use client";

export default function MiniWallet() {
  return (
    <div className="p-4 max-w-sm mx-auto space-y-4 border rounded-xl shadow">
      <h2 className="text-xl font-semibold">Mini Linera Wallet</h2>

      {/* Create Wallet Button */}
      <button className="w-full bg-blue-600 text-white py-2 rounded-lg">
        Create Wallet
      </button>

      {/* Address Display */}
      <div className="p-3 border rounded-lg">
        <p className="text-sm text-gray-600">Address:</p>
        <p className="font-mono text-sm">-</p>
      </div>

      {/* Balance Display */}
      <div className="p-3 border rounded-lg">
        <p className="text-sm text-gray-600">Balance:</p>
        <p className="font-semibold">0</p>
      </div>

      {/* Faucet Button */}
      <button className="w-full bg-green-600 text-white py-2 rounded-lg">
        Request Faucet
      </button>

      {/* Status / Logs */}
      <div className="text-sm text-gray-500 italic">Ready.</div>
    </div>
  );
}
