import { NextResponse } from "next/server";

// 네이버 금융 데이터를 서버(서버리스 함수)에서 대신 받아와 CORS 문제 없이 전달합니다.
// 클라이언트가 직접 네이버를 부르면 막히기 때문에, 이 라우트가 프록시 역할을 합니다.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

const HEADERS = {
  "User-Agent": UA,
  Referer: "https://finance.naver.com/",
  Accept: "application/json, text/plain, */*",
};

type Direction = "up" | "down" | "flat";

export type MarketItem = {
  key: string;
  label: string;
  value: string; // 현재가 (천단위 콤마 포함 문자열)
  change: string; // 전일대비 (부호 포함)
  rate: string; // 등락률 % (부호 포함)
  direction: Direction;
  unit: string;
  market: "KR" | "US" | "FX" | "COMM";
};

async function getJson(url: string): Promise<any> {
  const res = await fetch(url, { headers: HEADERS, cache: "no-store" });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.json();
}

function dirFromType(typeName: string | undefined, change: unknown): Direction {
  if (typeName) {
    const t = typeName.toUpperCase();
    if (t.includes("RISING") || t.includes("UP")) return "up";
    if (t.includes("FALLING") || t.includes("DOWN")) return "down";
    if (t.includes("UNCHANGED") || t.includes("EVEN") || t.includes("FLAT"))
      return "flat";
  }
  const n = parseFloat(String(change ?? "").replace(/[^0-9.\-]/g, ""));
  if (n > 0) return "up";
  if (n < 0) return "down";
  return "flat";
}

function stripSign(s: unknown): string {
  return String(s ?? "").replace(/^[-+]/, "").trim();
}

function norm(
  key: string,
  label: string,
  value: unknown,
  change: unknown,
  rate: unknown,
  typeName: string | undefined,
  unit: string,
  market: MarketItem["market"]
): MarketItem {
  const direction = dirFromType(typeName, change);
  const prefix = direction === "up" ? "+" : direction === "down" ? "-" : "";
  return {
    key,
    label,
    value: String(value ?? "-"),
    change: prefix + stripSign(change),
    rate: prefix + stripSign(rate) + "%",
    direction,
    unit,
    market,
  };
}

function fromDomestic(res: any, key: string, label: string): MarketItem {
  const d = res?.datas?.[0] ?? {};
  return norm(
    key,
    label,
    d.closePrice,
    d.compareToPreviousClosePrice,
    d.fluctuationsRatio,
    undefined, // 국내지수는 change 값에 부호가 이미 포함됨
    "pt",
    "KR"
  );
}

function findByName(arr: any[], name: string): any | undefined {
  return (arr ?? []).find((x) => x?.name === name);
}

export async function GET() {
  const [kospiR, kosdaqR, nasdaqR, majorsR] = await Promise.allSettled([
    getJson("https://polling.finance.naver.com/api/realtime/domestic/index/KOSPI"),
    getJson("https://polling.finance.naver.com/api/realtime/domestic/index/KOSDAQ"),
    getJson("https://api.stock.naver.com/index/.IXIC/basic"),
    getJson("https://m.stock.naver.com/front-api/marketIndex/majors"),
  ]);

  const items: MarketItem[] = [];

  if (kospiR.status === "fulfilled")
    items.push(fromDomestic(kospiR.value, "kospi", "코스피"));
  if (kosdaqR.status === "fulfilled")
    items.push(fromDomestic(kosdaqR.value, "kosdaq", "코스닥"));

  if (nasdaqR.status === "fulfilled") {
    const n = nasdaqR.value ?? {};
    items.push(
      norm(
        "nasdaq",
        "나스닥",
        n.closePrice,
        n.compareToPreviousClosePrice,
        n.fluctuationsRatio,
        undefined,
        "pt",
        "US"
      )
    );
  }

  if (majorsR.status === "fulfilled") {
    const result = majorsR.value?.result ?? {};
    const usd = findByName(result.exchange, "미국 USD");
    if (usd)
      items.push(
        norm(
          "usdkrw",
          "원/달러",
          usd.closePrice,
          usd.fluctuations,
          usd.fluctuationsRatio,
          usd.fluctuationsType?.name,
          "원",
          "FX"
        )
      );

    const goldIntl = findByName(result.metals, "국제 금");
    if (goldIntl)
      items.push(
        norm(
          "gold",
          "금(국제)",
          goldIntl.closePrice,
          goldIntl.fluctuations,
          goldIntl.fluctuationsRatio,
          goldIntl.fluctuationsType?.name,
          "$",
          "COMM"
        )
      );

    const goldKr = findByName(result.metals, "국내 금");
    if (goldKr)
      items.push(
        norm(
          "goldkr",
          "금(국내)",
          goldKr.closePrice,
          goldKr.fluctuations,
          goldKr.fluctuationsRatio,
          goldKr.fluctuationsType?.name,
          "원/g",
          "COMM"
        )
      );
  }

  return NextResponse.json(
    { items, updatedAt: new Date().toISOString() },
    {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
      },
    }
  );
}
