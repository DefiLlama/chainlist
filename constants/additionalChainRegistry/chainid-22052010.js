export const data = {
  name: "Nowa Mainnet Alpha",
  chain: "NOWA",
  rpc: [
    "https://tnode1.nowa.finance",
    "https://tnode2.nowa.finance",
    "https://tnode3.nowa.finance"
  ],
  nativeCurrency: {
    name: "Nowa",
    symbol: "NOWA",
    decimals: 18
  },
  features: [{ name: "EIP155" }, { name: "EIP1559" }],
  infoURL: "https://nowa.finance",
  description: "Mainnet Alpha is the current phase. It is a pre-mainnet phase, not a testnet or mainnet, and some rules differ from NOWA mainnet. For example, users get NUSC by staking NOWA on BNB Chain (BSC) instead of depositing USDT or USDC.",
  shortName: "nowa",
  chainId: 22052010,
  networkId: 22052010,
  icon: "https://nowa.finance/favicon.svg",
  explorers: [
    {
      name: "Nowa Explorer",
      url: "https://trace.nowa.finance",
      standard: "EIP3091",
      icon: "https://nowa.finance/favicon.svg",
    }
  ]
};
