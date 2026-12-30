import chainIds from "../constants/chainIds.js";
import { overwrittenChains } from "../constants/additionalChainRegistry/list.js";

// Every name that getStaticProps of the chain pages can resolve: id, name and slug (as used in the sitemap).
export function getChainPaths(chains) {
  const names = new Set();

  for (const chain of [...chains, ...overwrittenChains]) {
    const chainId = chain.chainId.toString();
    names.add(chainId);
    names.add(chain.name.toLowerCase());
    if (chainIds[chainId]) {
      names.add(chainIds[chainId]);
    }
  }

  return [...names].map((chain) => ({ params: { chain } }));
}
