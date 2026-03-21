"use client";
import Link from "next/link";

const ConnectWallet = () => {
  return (
    <div className="flex justify-between items-start md:items-center">
      <Link href="/">
        <span
          className="font-bold text-4xl hover:text-red-500"
          style={{ fontFamily: `sour_gummy, sans-serif` }}
        >
          C138-B
        </span>
      </Link>
      <div className="text-xs md:text-sm text-white/70">
        wallet mode disabled for static preview
      </div>
    </div>
  );
};

export default ConnectWallet;
