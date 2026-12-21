import React, { useMemo } from 'react';
import { useRouter } from 'next/router';
import { isTestnet } from '../utils';

const createSearchMatcher = (searchTerm) => {
  const normalized = searchTerm.toLowerCase();
  return (value) => value?.toLowerCase().includes(normalized);
};

const matchesSearchTerm = (chain, matcher) => {
  return (
    matcher(chain.chain) ||
    matcher(chain.chainId.toString()) ||
    matcher(chain.name) ||
    matcher(chain.nativeCurrency?.symbol || '')
  );
};

export const useFilteredChains = (chains) => {
  const [chainName, setChainName] = React.useState("");
  const router = useRouter();
  const { testnets, testnet, search } = router.query;

  const chainToFilter = useMemo(() => {
    if (search?.length > 0 && chainName.length === 0) {
      return typeof search === "string" ? search : search[0];
    }
    return chainName;
  }, [search, chainName]);

  const includeTestnets = useMemo(() => {
    return (testnets === "true" || testnet === "true");
  }, [testnets, testnet]);

  const finalChains = useMemo(() => {
    if (!chains?.length) return [];

    const query = chainToFilter.trim();
    const matcher = query ? createSearchMatcher(query) : null;
    // Match eth_chainId values exactly so 0x1 doesn't also match chain 10.
    const hexChainId = /^0x[0-9a-f]{1,64}$/i.test(query) ? BigInt(query).toString() : null;

    return chains.filter((chain) => {
      if (!includeTestnets && isTestnet(chain)) {
        return false;
      }

      return (
        !matcher ||
        (hexChainId !== null && chain.chainId.toString() === hexChainId) ||
        matchesSearchTerm(chain, matcher)
      );
    });
  }, [includeTestnets, chainToFilter, chains]);

  return {
    chainName,
    setChainName,
    finalChains
  };
};
