import type { Holding, StockMarket } from "./portfolio.ts";

export type LiveQuote = {
  id: string;
  currentPrice: number;
  exchangeRate: number;
  source?: "NAVER" | "YAHOO";
  asOf?: string;
};

export type QuoteLookupHolding = Pick<Holding, "id" | "market" | "ticker" | "currency">;

export function naverSymbolsForHolding(
  holding: Pick<Holding, "market" | "ticker">
): string[] {
  const ticker = holding.ticker.trim().toUpperCase();
  if (holding.market === "US") {
    if (ticker.includes(".")) return [ticker];
    return [`${ticker}.O`, `${ticker}.N`, `${ticker}.K`, `${ticker}.A`];
  }
  if (holding.market === "JP") return [ticker.endsWith(".T") ? ticker : `${ticker}.T`];
  if (holding.market === "CN") {
    if (/\.(SS|SZ|HK)$/.test(ticker)) return [ticker];
    return [ticker.startsWith("6") ? `${ticker}.SS` : `${ticker}.SZ`];
  }
  return [ticker];
}

export function applyLiveQuotes(holdings: Holding[], quotes: LiveQuote[]): Holding[] {
  const quoteById = new Map(quotes.map((quote) => [quote.id, quote]));

  return holdings.map((holding) => {
    const quote = quoteById.get(holding.id);
    if (!quote) return holding;

    const { valueKrwOverride: _snapshotValue, ...liveHolding } = holding;
    return {
      ...liveHolding,
      currentPrice: quote.currentPrice,
      exchangeRate: quote.exchangeRate,
    };
  });
}

export function exchangeCodeForMarket(market: StockMarket): "USD" | "JPY" | "CNY" | null {
  if (market === "US") return "USD";
  if (market === "JP") return "JPY";
  if (market === "CN") return "CNY";
  return null;
}
