export const data = {
  name: "Mind Chain Testnet",
  chain: "MIND",
  rpc: ["https://testnet-rpc.mwchain.io"],
  faucets: [],
  nativeCurrency: {
    name: "Nila Token",
    symbol: "NILA",
    decimals: 18,
  },
  features: [{ name: "EIP155" }, { name: "EIP1559" }],
  shortName: "mindt",
  chainId: 2727,
  networkId: 2727,
  explorers: [
    {
      name: "Mind Chain Testnet explorer",
      url: "https://testnet.mwscan.io",
      standard: "EIP3091",
    },
  ],
};
