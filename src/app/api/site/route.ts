import { NextResponse } from "next/server";
import { getPublicSiteData } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getPublicSiteData();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Public site GET error:", err);
    return NextResponse.json({ error: "Failed to load site data" }, { status: 500 });
  }
}
