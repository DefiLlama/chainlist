// Search results only. An additionalChainRegistry entry would replace the network
// already using this ID in the API, wallet links and generated RPC list.
export const sharedIdTestnets = [
  {
    name: "BOT Chain Testnet",
    chain: "BOT",
    chainId: 968,
    networkId: 968,
    sharedChainIdWith: "Datagram",
    nativeCurrency: { name: "BOT", symbol: "BOT", decimals: 18 },
    rpc: [{ url: "https://rpc.bohr.life" }],
    explorers: [{ name: "BOTScan", url: "https://scan.bohr.life/" }],
    infoURL: "https://dev-docs.botchain.ai/docs/Developers/quick-guide/",
  },
];
