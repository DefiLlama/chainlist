export const data = {
  "name": "Windpay Testnet",
  "chain": "WIND",
  "rpc": [
    {
      "url": "https://rpc.windpay.org/trpc",
      "tracking": "limited",
      "trackingDetails": "IP addresses and request logs are kept only as long as needed for security and troubleshooting, then deleted. https://windpay.org/privacy"
    },
    {
      "url": "wss://rpc.windpay.org/trpcws",
      "tracking": "limited",
      "trackingDetails": "IP addresses and request logs are kept only as long as needed for security and troubleshooting, then deleted. https://windpay.org/privacy"
    },
  ],
  "faucets": ["https://faucet.windpay.org"],
  "nativeCurrency": {
    "name": "Windpay",
    "symbol": "WIND",
    "decimals": 18
  },
  "features": [{ "name": "EIP155" }, { "name": "EIP1559" }],
  "infoURL": "https://windpay.org",
  "shortName": "wind-testnet",
  "chainSlug": "windpay",
  "chainId": 5552040,
  "networkId": 5552040,
  "icon": "https://github.com/xwindpay/logo/blob/main/windpay%20logo.jpeg?raw=true",
  "explorers": [{
    "name": "windpay testnet explorer",
    "url": "https://texplorer.windpay.org",
    "icon": "windpay",
    "standard": "EIP3091"
  }]
}
