export default function FaucetButton({ wallet }) {
  const requestFaucet = async () => {
    const res = await fetch("/api/request-faucet", {
      method: "POST",
      body: JSON.stringify({ address: wallet.address }),
    });
    alert(await res.text());
  };

  return (
    <button style={{ marginTop: "1rem", padding: "0.5rem 1rem" }} onClick={requestFaucet}>
      Request Faucet
    </button>
  );
}
