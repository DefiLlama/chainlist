export const data = {
  name: "Zama Gateway Mainnet",
  chain: "Zama Gateway",
  rpc: ["https://rpc.mainnet.zama.org"],
  faucets: [],
  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },
  infoURL: "https://www.zama.org",
  shortName: "zama-gateway",
  chainId: 261131,
  networkId: 261131,
  explorers: [
    {
      name: "Zama Gateway Mainnet Explorer",
      url: "https://explorer.mainnet.zama.org",
      standard: "EIP3091",
    },
  ],
  parent: {
    type: "L2",
    chain: "eip155-42161",
  },
  status: "active",
};
