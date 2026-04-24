'use client';

import { useWalletStore } from '@/lib/walletStore';

const chains = ['Ethereum Mainnet', 'Polygon', 'Sepolia'] as const;

export default function SwitchChain() {
  const { chain, switchChain, connected } = useWalletStore();

  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-3">
        {chains.map((c) => {
          const isActive = chain === c;
          return (
            <button
              key={c}
              onClick={() => connected && switchChain(c)}
              disabled={!connected}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                ${isActive && connected
                  ? 'bg-white text-black'
                  : 'bg-white/5 border border-white/15 text-white/60 hover:border-white/30'
                }
                ${!connected ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {c === 'Ethereum Mainnet' ? 'Mainnet' : c}
            </button>
          );
        })}
      </div>
      <span className="text-xs text-white/30 ml-2">← highlighted = active chain</span>
    </div>
  );
}
