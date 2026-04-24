'use client';

import { useWalletStore } from '@/lib/walletStore';

const wallets = [
  { name: 'MetaMask', icon: '🦊', id: 'metamask' },
  { name: 'Coinbase', icon: '🔵', id: 'coinbase' },
  { name: 'WalletConnect', icon: '🔗', id: 'walletconnect' },
];

export default function WalletConnect() {
  const { connect, connected, connector } = useWalletStore();

  return (
    <div className="grid grid-cols-3 gap-3">
      {wallets.map((wallet) => {
        const isActive = connected && connector === wallet.id;
        return (
          <button
            key={wallet.id}
            onClick={() => connect(wallet.id)}
            className={`flex flex-col items-center gap-2 py-4 px-3 rounded-xl border transition-all duration-200
              ${isActive
                ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                : 'border-white/10 bg-white/5 text-white/70 hover:border-white/30 hover:bg-white/10'
              }`}
          >
            <span className="text-2xl">{wallet.icon}</span>
            <span className="font-semibold text-sm">{wallet.name}</span>
            <span className="text-xs text-white/40">
              {isActive ? '✓ Connected' : 'Click to connect'}
            </span>
          </button>
        );
      })}
    </div>
  );
}
