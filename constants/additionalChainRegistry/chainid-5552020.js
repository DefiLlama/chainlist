export const data = {
  "name": "Windpay Mainnet",
  "chain": "WIND",
  "rpc": [
    {
      "url": "https://rpc.windpay.org/rpc",
      "tracking": "limited",
      "trackingDetails": "IP addresses and request logs are kept only as long as needed for security and troubleshooting, then deleted. https://windpay.org/privacy"
    },
    {
      "url": "wss://rpc.windpay.org/rpcws",
      "tracking": "limited",
      "trackingDetails": "IP addresses and request logs are kept only as long as needed for security and troubleshooting, then deleted. https://windpay.org/privacy"
    },
  ],
  "faucets": [],
  "nativeCurrency": {
    "name": "Windpay",
    "symbol": "WIND",
    "decimals": 18
  },
  "features": [{ "name": "EIP155" }, { "name": "EIP1559" }],
  "infoURL": "https://windpay.org",
  "shortName": "WIND",
  "chainSlug": "windpay",
  "chainId": 5552020,
  "networkId": 5552020,
  "icon": "https://github.com/xwindpay/logo/blob/main/windpay%20logo.jpeg?raw=true",
  "explorers": [{
    "name": "windpay explorer",
    "url": "https://explorer.windpay.org",
    "icon": "windpay",
    "standard": "EIP3091"
  }]
}
