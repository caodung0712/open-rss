import type { Pool } from "pg";
import { getDbPool } from "./db";

export interface SavedKeywordItem {
  keyword: string;
  created_at: string;
}

export function normalizeKeyword(raw: string): string {
  return (raw || "").trim().replace(/\s+/g, " ").slice(0, 100);
}

let schemaReadyPromise: Promise<void> | null = null;

/**
 * Ensures lightweight Postgres table for saved search keywords.
 */
export async function ensureSavedKeywordsSchema(
  poolArg?: Pool | null
): Promise<Pool> {
  const p = poolArg ?? getDbPool();
  if (!p) {
    throw new Error("Thiếu DATABASE_URL để sử dụng tính năng Từ khoá đã lưu.");
  }

  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await p.query(`
        CREATE TABLE IF NOT EXISTS rss_saved_keywords (
          keyword TEXT PRIMARY KEY,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }

  await schemaReadyPromise;
  return p;
}

export async function listSavedKeywords(): Promise<SavedKeywordItem[]> {
  const p = await ensureSavedKeywordsSchema();
  const res = await p.query<{ keyword: string; created_at: Date }>(
    `SELECT keyword, created_at
     FROM rss_saved_keywords
     ORDER BY created_at DESC, keyword ASC`
  );
  return res.rows.map((r) => ({
    keyword: r.keyword,
    created_at:
      r.created_at instanceof Date
        ? r.created_at.toISOString()
        : String(r.created_at),
  }));
}

export async function saveKeyword(raw: string): Promise<SavedKeywordItem> {
  const keyword = normalizeKeyword(raw);
  if (!keyword) {
    throw new Error("Từ khoá không hợp lệ.");
  }
  const p = await ensureSavedKeywordsSchema();
  const res = await p.query<{ keyword: string; created_at: Date }>(
    `INSERT INTO rss_saved_keywords (keyword)
     VALUES ($1)
     ON CONFLICT (keyword) DO UPDATE SET created_at = NOW()
     RETURNING keyword, created_at`,
    [keyword]
  );
  const row = res.rows[0];
  return {
    keyword: row.keyword,
    created_at:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
  };
}

export async function deleteSavedKeyword(raw: string): Promise<void> {
  const keyword = normalizeKeyword(raw);
  if (!keyword) return;
  const p = await ensureSavedKeywordsSchema();
  await p.query("DELETE FROM rss_saved_keywords WHERE keyword = $1", [keyword]);
}
