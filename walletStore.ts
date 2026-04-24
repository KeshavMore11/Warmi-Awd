import { create } from 'zustand';

type Chain = 'Ethereum Mainnet' | 'Polygon' | 'Sepolia';

interface WalletState {
  connected: boolean;
  address: string;
  chain: Chain;
  connector: string;
  connect: (connector: string) => void;
  disconnect: () => void;
  switchChain: (chain: Chain) => void;
}

function randomAddress() {
  const hex = () => Math.floor(Math.random() * 16).toString(16);
  const part = (n: number) => Array.from({ length: n }, hex).join('');
  return `0x${part(4)}${part(4)}...${part(4)}`;
}

export const useWalletStore = create<WalletState>((set) => ({
  connected: false,
  address: '',
  chain: 'Ethereum Mainnet',
  connector: '',

  connect: (connector: string) =>
    set({
      connected: true,
      address: randomAddress(),
      connector,
      chain: 'Ethereum Mainnet',
    }),

  disconnect: () =>
    set({
      connected: false,
      address: '',
      connector: '',
    }),

  switchChain: (chain: Chain) => set({ chain }),
}));
