// AjoBook on Stellar: where the book lives.
//
// `circles` is the contract ID (C…) of the AjoCircle contract the page opens
// by default. A `?book=C…` link opens a different book, and `?book=new` shows
// the one-time setup screen to start another one.
// Deploy a fresh book with `npm run deploy` (see scripts/deploy.mjs).
export const STELLAR = {
  // Stellar testnet, kept in test XLM (deployed 30 Nov 2026)
  circles: "CABX3ICGFBYJIDKFUALG6XDQHFV2IAVHEEXISKJT6UKJU23OR4WQP47W",
};

// The same contract kept in test USDC: add
// ?book=CBFTAOODSHRWXTTEYBKTC5LBCPLNXTRLJBLDI3UNBOTZNE2BN2ENCQOE to the link.
