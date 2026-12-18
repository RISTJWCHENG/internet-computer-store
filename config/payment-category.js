// The name of a technical component alone is not enough to classify a project.
// Prefer its payment function when a shielded ledger is used to transfer funds.
export function isPrivatePaymentApp(text) {
  return /\bshielded ledgers?\b/i.test(text) &&
    /\b(?:payments?|transfers?|send)\b/i.test(text) &&
    /\b(?:ICP|ckBTC|BTC|ETH|ckETH|tokens?|stablecoins?)\b/i.test(text);
}
