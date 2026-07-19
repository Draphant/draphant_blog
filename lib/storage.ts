"use client";

import { useEffect, useState } from "react";

// localStorage에 데이터를 저장/불러오는 훅.
// 서버 렌더 시에는 seed로 시작하고, 브라우저에서 저장된 값이 있으면 덮어씁니다.
export function useLocalRows<T>(key: string, seed: T[]) {
  const [rows, setRows] = useState<T[]>(seed);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setRows(JSON.parse(raw) as T[]);
    } catch {
      /* 무시 */
    }
    setReady(true);
  }, [key]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(key, JSON.stringify(rows));
    } catch {
      /* 무시 */
    }
  }, [key, rows, ready]);

  return { rows, setRows, ready };
}

export function uid(prefix = "row"): string {
  return `${prefix}-${Math.floor(performance.now() * 1000).toString(36)}-${Math.floor(
    performance.timeOrigin % 1000
  )}`;
}

// 배열(객체) → CSV 다운로드
export function downloadCsv(
  filename: string,
  headers: { key: string; label: string }[],
  rows: Record<string, unknown>[]
) {
  const esc = (v: unknown) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = headers.map((h) => esc(h.label)).join(",");
  const body = rows
    .map((r) => headers.map((h) => esc(r[h.key])).join(","))
    .join("\n");
  // Excel 한글 깨짐 방지용 BOM
  const blob = new Blob(["﻿" + head + "\n" + body], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// 현재 주차 (ISO week) 문자열 헬퍼: 2026-W29
export function currentWeek(): string {
  const d = new Date();
  const target = new Date(d.valueOf());
  const dayNr = (d.getDay() + 6) % 7;
  target.setDate(target.getDate() - dayNr + 3);
  const firstThursday = target.valueOf();
  target.setMonth(0, 1);
  if (target.getDay() !== 4) {
    target.setMonth(0, 1 + ((4 - target.getDay() + 7) % 7));
  }
  const week = 1 + Math.ceil((firstThursday - target.valueOf()) / 604800000);
  return `${d.getFullYear()}-W${String(week).padStart(2, "0")}`;
}

export function currentMonth(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}
