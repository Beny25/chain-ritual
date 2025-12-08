import MiniWallet from "../components/MiniWallet";

export default function Home() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-black text-white p-6">
      <div className="w-full max-w-md">
        <MiniWallet />
      </div>
    </main>
  );
}
