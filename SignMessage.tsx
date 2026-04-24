'use client';

import { useState } from 'react';
import { useWalletStore } from '@/lib/walletStore';

export default function SignMessage() {
  const { connected } = useWalletStore();
  const [message, setMessage] = useState('Hello Web3!');
  const [signature, setSignature] = useState('');
  const [signing, setSigning] = useState(false);

  const handleSign = async () => {
    if (!connected || !message) return;
    setSigning(true);
    setSignature('');

    await new Promise((r) => setTimeout(r, 1200));

    const sig = '0x' + Array.from({ length: 130 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join('');
    setSignature(sig);
    setSigning(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <label className="text-sm text-white/60 w-24 shrink-0">Message:</label>
        <div className="flex gap-3 flex-1">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Hello Web3!"
            disabled={!connected}
            className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-white/20 outline-none focus:border-white/30 disabled:opacity-40"
          />
          <button
            onClick={handleSign}
            disabled={!connected || signing || !message}
            className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {signing ? 'Signing...' : 'Sign Message'}
          </button>
        </div>
      </div>

      <div>
        <p className="text-xs text-white/30 mb-2">Signature output:</p>
        <div className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-xs text-white/50 break-all min-h-[44px]">
          {signature || '0xabc123def456... (appears here after signing)'}
        </div>
      </div>

      {!connected && (
        <p className="text-xs text-white/30 italic">Connect a wallet to sign messages</p>
      )}
    </div>
  );
}
