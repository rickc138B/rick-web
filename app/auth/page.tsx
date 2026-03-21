import Link from "next/link";

export default function Auth() {
  return (
    <>
      <div className="absolute bg-black h-full w-full top-0 opacity-80 z-5"></div>
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 text-white">
        <div className="max-w-md rounded-xl border border-white/15 bg-black/50 p-6 text-center backdrop-blur-sm">
          <h1 className="mb-3 text-2xl font-semibold">Wallet mode disabled</h1>
          <p className="mb-5 text-sm text-white/75">
            WalletConnect is temporarily turned off while the site is being rebuilt for a clean static deployment.
          </p>
          <Link href="/" className="inline-flex rounded-md border border-white px-4 py-2 text-sm hover:bg-white hover:text-black">
            Back home
          </Link>
        </div>
      </div>
    </>
  );
}
