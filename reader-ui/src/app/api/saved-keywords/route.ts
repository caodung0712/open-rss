import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import {
  deleteSavedKeyword,
  listSavedKeywords,
  saveKeyword,
} from "@/lib/saved-keywords";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
  }

  try {
    const keywords = await listSavedKeywords();
    return NextResponse.json({ keywords });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Lỗi tải danh sách từ khoá đã lưu.",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
  }

  try {
    const body = (await req.json()) as { keyword?: string };
    const item = await saveKeyword(body.keyword || "");
    return NextResponse.json({ ok: true, item });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Không thể lưu từ khoá.",
      },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
  }

  try {
    let keyword = req.nextUrl.searchParams.get("keyword") || "";
    if (!keyword) {
      const body = (await req.json().catch(() => ({}))) as { keyword?: string };
      keyword = body.keyword || "";
    }
    if (!keyword.trim()) {
      return NextResponse.json({ error: "Thiếu từ khoá." }, { status: 400 });
    }
    await deleteSavedKeyword(keyword);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Không thể xoá từ khoá.",
      },
      { status: 500 }
    );
  }
}
