'use client';

import { useState } from 'react';
import { useWalletStore } from '@/lib/walletStore';

export default function SendTransaction() {
  const { connected } = useWalletStore();
  const [to, setTo] = useState('');
  const [amount, setAmount] = useState('0.01');
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [txHash, setTxHash] = useState('');

  const handleSend = async () => {
    if (!connected || !to || !amount) return;
    setStatus('pending');

    await new Promise((r) => setTimeout(r, 1800));

    const hash = '0x' + Array.from({ length: 64 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join('');
    setTxHash(hash);
    setStatus('success');

    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <label className="text-sm text-white/60 w-28 shrink-0">To address:</label>
        <input
          value={to}
          onChange={(e) => setTo(e.target.value)}
          placeholder="0xRecipient..."
          disabled={!connected}
          className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-white/20 outline-none focus:border-white/30 disabled:opacity-40"
        />
      </div>

      <div className="flex items-center gap-4">
        <label className="text-sm text-white/60 w-28 shrink-0">Amount (ETH):</label>
        <div className="flex gap-3 flex-1">
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.01"
            disabled={!connected}
            className="w-40 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-white/20 outline-none focus:border-white/30 disabled:opacity-40"
          />
          <button
            onClick={handleSend}
            disabled={!connected || status === 'pending' || !to}
            className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200
              ${status === 'success'
                ? 'bg-green-600 text-white'
                : status === 'pending'
                  ? 'bg-green-800 text-green-300 cursor-wait'
                  : 'bg-green-600 hover:bg-green-500 text-white'
              } disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            {status === 'pending' ? 'Sending...' : status === 'success' ? '✓ Sent!' : 'Send ETH'}
          </button>
        </div>
      </div>

      {status === 'success' && (
        <div className="px-4 py-3 rounded-lg bg-green-500/10 border border-green-500/20 text-xs text-green-400 break-all">
          Tx Hash: {txHash}
        </div>
      )}

      {!connected && (
        <p className="text-xs text-white/30 italic">Connect a wallet to send transactions</p>
      )}
    </div>
  );
}
