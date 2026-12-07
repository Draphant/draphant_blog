import test from "node:test";
import assert from "node:assert/strict";
import { holdingValueKrw, parsePortfolioText, summarizePortfolio } from "../lib/portfolio.ts";
import { CAPTURED_HOLDINGS, PORTFOLIO_SNAPSHOT } from "../lib/portfolio-data.ts";

const holdings = [
  {
    id: "kr-1",
    market: "KR" as const,
    name: "국내 예시 종목",
    ticker: "KR",
    quantity: 10,
    currentPrice: 10000,
    currency: "KRW" as const,
    exchangeRate: 1,
  },
  {
    id: "us-1",
    market: "US" as const,
    name: "미국 예시 종목",
    ticker: "US",
    quantity: 2,
    currentPrice: 100,
    currency: "USD" as const,
    exchangeRate: 1000,
  },
  {
    id: "jp-1",
    market: "JP" as const,
    name: "일본 예시 종목",
    ticker: "JP",
    quantity: 100,
    currentPrice: 10,
    currency: "JPY" as const,
    exchangeRate: 10,
  },
];

test("보유 수량·현재가·환율로 원화 평가금액을 계산한다", () => {
  assert.equal(
    holdingValueKrw({
      id: "us-1",
      market: "US",
      name: "미국 예시 종목",
      ticker: "US",
      quantity: 2,
      currentPrice: 100,
      currency: "USD",
      exchangeRate: 1350,
    }),
    270000
  );
});

test("전체 평가금액과 국가별·종목별 비중을 계산한다", () => {
  const summary = summarizePortfolio(holdings);

  assert.equal(summary.totalValueKrw, 310000);
  assert.deepEqual(summary.marketTotals, { KR: 100000, US: 200000, JP: 10000 });
  assert.equal(summary.marketWeights.KR, 100000 / 310000 * 100);
  assert.equal(summary.marketWeights.US, 200000 / 310000 * 100);
  assert.equal(summary.marketWeights.JP, 10000 / 310000 * 100);
  assert.equal(summary.positions[0].holding.ticker, "US");
  assert.equal(summary.positions[0].weight, 200000 / 310000 * 100);
});

test("캡처에서 정리한 탭 또는 쉼표 구분 데이터를 종목 목록으로 변환한다", () => {
  const result = parsePortfolioText(
    "US\t애플\tAAPL\t2\t190\t1350\nJP,소니,6758,10,3000,9.2\nKR\t삼성전자\t005930\t3\t70000\t1"
  );

  assert.equal(result.length, 3);
  assert.deepEqual(result.map((item) => item.currency), ["USD", "JPY", "KRW"]);
  assert.equal(result[0].quantity, 2);
  assert.equal(result[1].exchangeRate, 9.2);
});

test("제공된 4장의 캡처 잔고를 국가별 수량과 평가금액으로 반영한다", () => {
  const summary = summarizePortfolio(CAPTURED_HOLDINGS);

  assert.equal(CAPTURED_HOLDINGS.length, 17);
  assert.deepEqual(
    Object.fromEntries(
      (["KR", "US", "JP"] as const).map((market) => [
        market,
        CAPTURED_HOLDINGS.filter((holding) => holding.market === market).length,
      ])
    ),
    { KR: 9, US: 7, JP: 1 }
  );
  assert.equal(Math.round(summary.marketTotals.KR), 76_116_680);
  assert.equal(Math.round(summary.marketTotals.US), 37_925_732);
  assert.equal(Math.round(summary.marketTotals.JP), 3_012_498);
  assert.equal(Math.round(summary.totalValueKrw), 117_054_910);
  assert.equal(PORTFOLIO_SNAPSHOT.domesticCashKrw, 91_049);
});
