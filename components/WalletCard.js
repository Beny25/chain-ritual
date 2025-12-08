export default function WalletCard({ wallet }) {
  const copyAddress = () => navigator.clipboard.writeText(wallet.address);

  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", marginTop: "1rem" }}>
      <p><strong>Wallet Address:</strong> {wallet.address}</p>
      <p><strong>Balance:</strong> {wallet.balance} $LIN</p>
      <button onClick={copyAddress}>Copy Address</button>
    </div>
  );
}
