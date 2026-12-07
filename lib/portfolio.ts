export type StockMarket = "KR" | "US" | "JP";
export type Currency = "KRW" | "USD" | "JPY";

export type Holding = {
  id: string;
  market: StockMarket;
  name: string;
  ticker: string;
  quantity: number;
  currentPrice: number;
  currency: Currency;
  exchangeRate: number;
  /** 증권사 캡처가 수수료·환산 방식 등으로 단순 곱과 다를 때 쓰는 원화 평가금액 */
  valueKrwOverride?: number;
};

export function holdingValueKrw(holding: Holding): number {
  return holding.valueKrwOverride ?? holding.quantity * holding.currentPrice * holding.exchangeRate;
}

const MARKET_CURRENCY: Record<StockMarket, Currency> = {
  KR: "KRW",
  US: "USD",
  JP: "JPY",
};

export function parsePortfolioText(text: string): Holding[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      const [marketValue, name = "", ticker = "", quantityValue, priceValue, rateValue] =
        line.split(/\t|,/).map((cell) => cell.trim());
      const market = marketValue?.toUpperCase() as StockMarket;
      const quantity = Number(quantityValue);
      const currentPrice = Number(priceValue);
      const exchangeRate = Number(rateValue);
      if (
        !(["KR", "US", "JP"] as string[]).includes(market) ||
        !name ||
        !ticker ||
        !Number.isFinite(quantity) ||
        !Number.isFinite(currentPrice) ||
        !Number.isFinite(exchangeRate)
      ) {
        return null;
      }
      return {
        id: `import-${index}-${ticker}`,
        market,
        name,
        ticker,
        quantity,
        currentPrice,
        currency: MARKET_CURRENCY[market],
        exchangeRate,
      } satisfies Holding;
    })
    .filter((holding): holding is Holding => holding !== null);
}

export type PortfolioPosition = {
  holding: Holding;
  valueKrw: number;
  weight: number;
};

export type PortfolioSummary = {
  totalValueKrw: number;
  marketTotals: Record<StockMarket, number>;
  marketWeights: Record<StockMarket, number>;
  positions: PortfolioPosition[];
};

export function summarizePortfolio(holdings: Holding[]): PortfolioSummary {
  const positions = holdings.map((holding) => ({
    holding,
    valueKrw: holdingValueKrw(holding),
    weight: 0,
  }));
  const totalValueKrw = positions.reduce((sum, position) => sum + position.valueKrw, 0);
  const marketTotals: Record<StockMarket, number> = { KR: 0, US: 0, JP: 0 };

  positions.forEach((position) => {
    marketTotals[position.holding.market] += position.valueKrw;
    position.weight = totalValueKrw ? (position.valueKrw / totalValueKrw) * 100 : 0;
  });
  positions.sort((a, b) => b.valueKrw - a.valueKrw);

  return {
    totalValueKrw,
    marketTotals,
    marketWeights: {
      KR: totalValueKrw ? (marketTotals.KR / totalValueKrw) * 100 : 0,
      US: totalValueKrw ? (marketTotals.US / totalValueKrw) * 100 : 0,
      JP: totalValueKrw ? (marketTotals.JP / totalValueKrw) * 100 : 0,
    },
    positions,
  };
}
