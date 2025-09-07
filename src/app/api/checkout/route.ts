import { NextResponse } from "next/server";
import { getProductBySlug } from "@/data/catalog";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const slug = String(body?.slug || "");
    const qtyRaw = Number(body?.qty);
    const qty = Number.isFinite(qtyRaw) && qtyRaw > 0 ? Math.floor(qtyRaw) : 0;

    if (!slug || qty <= 0) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const product = getProductBySlug(slug);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const total = product.price * qty;
    // In a real app, you'd create a payment intent here.
    return NextResponse.json({ total, currency: "USD" });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
