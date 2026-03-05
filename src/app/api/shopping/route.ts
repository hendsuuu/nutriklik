import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Get all shopping items
export async function GET() {
  try {
    const items = await prisma.shoppingItem.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ items });
  } catch (error) {
    console.error("Get shopping list error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar belanja." },
      { status: 500 },
    );
  }
}

// Add items to shopping list
export async function POST(request: NextRequest) {
  try {
    const { items } = await request.json();

    const created = await prisma.shoppingItem.createMany({
      data: items.map(
        (item: {
          name: string;
          quantity: number;
          unit: string;
          recipeTitle: string;
          displayAmount: string;
          totalPrice: number;
        }) => ({
          name: item.name,
          quantity: item.quantity,
          unit: item.unit,
          recipeTitle: item.recipeTitle,
          displayAmount: item.displayAmount,
          totalPrice: item.totalPrice,
        }),
      ),
    });

    return NextResponse.json({ count: created.count });
  } catch (error) {
    console.error("Add shopping items error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan bahan." },
      { status: 500 },
    );
  }
}

// Clear all shopping items
export async function DELETE() {
  try {
    await prisma.shoppingItem.deleteMany();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Clear shopping list error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus daftar." },
      { status: 500 },
    );
  }
}
