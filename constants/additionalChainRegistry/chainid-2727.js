export const data = {
  name: "MindChain Testnet",
  chain: "MindChain",
  rpc: ["https://testnet-rpc.mwchain.io"],
  faucets: ["https://testnet.mwscan.io/faucet"],
  nativeCurrency: {
    name: "NILA Coin",
    symbol: "NILA",
    decimals: 18,
  },
  features: [{ name: "EIP155" }, { name: "EIP1559" }],
  shortName: "mw",
  chainId: 2727,
  networkId: 2727,
  explorers: [
    {
      name: "MindChain Testnet explorer",
      url: "https://testnet.mwscan.io",
      standard: "EIP3091",
    },
  ],
};
