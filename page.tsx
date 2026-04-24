'use client';

import WalletConnect from '@/components/WalletConnect';
import SwitchChain from '@/components/SwitchChain';
import SendTransaction from '@/components/SendTransaction';
import SignMessage from '@/components/SignMessage';
import { useWalletStore } from '@/lib/walletStore';

export default function Home() {
  const { connected, address, chain, disconnect } = useWalletStore();

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white font-mono">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-white/10">
        <h1 className="text-xl font-bold tracking-tight text-white">Web3 App</h1>
        {connected && (
          <button
            onClick={disconnect}
            className="px-5 py-2 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-all text-sm"
          >
            Disconnect
          </button>
        )}
        {!connected && (
          <div className="px-5 py-2 rounded-lg bg-blue-600 text-white text-sm cursor-default opacity-60 select-none">
            Not Connected
          </div>
        )}
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-1">

        {/* Section 1 - Wallet Connect */}
        <Section number={1} title="WALLET CONNECT SECTION">
          <WalletConnect />
        </Section>

        {/* Section 2 - Connected Address */}
        <Section number={2} title="CONNECTED ADDRESS (shown after connecting)">
          {connected ? (
            <div className="flex gap-3 items-center">
              <div className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-sm text-green-400 font-mono">
                {address} | Chain: {chain}
              </div>
              <button
                onClick={disconnect}
                className="px-5 py-3 rounded-lg border border-red-400/50 text-red-400 hover:bg-red-400/10 transition-all text-sm whitespace-nowrap"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <div className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white/30 italic">
              Connect a wallet to see your address here...
            </div>
          )}
        </Section>

        {/* Section 3 - Switch Chain */}
        <Section number={3} title="SWITCH CHAIN SECTION">
          <SwitchChain />
        </Section>

        {/* Section 4 - Send Transaction */}
        <Section number={4} title="SEND TRANSACTION SECTION">
          <SendTransaction />
        </Section>

        {/* Section 5 - Sign Message */}
        <Section number={5} title="SIGN MESSAGE SECTION">
          <SignMessage />
        </Section>

      </div>
    </main>
  );
}

function Section({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div className="border border-white/10 rounded-xl p-6 bg-white/[0.02]">
      <p className="text-xs text-white/40 tracking-widest mb-4 uppercase">
        {number}. {title}
      </p>
      {children}
    </div>
  );
}
