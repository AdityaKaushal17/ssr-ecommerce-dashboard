import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import Order from "@/models/Order";

// GET - Fetch dashboard statistics
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const [totalProducts, activeProducts, totalOrders, totalRevenue, recentOrders, lowStockProducts] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ status: "active" }),
      Order.countDocuments({ status: { $ne: "cancelled" } }),
      Order.aggregate([
        { $match: { status: { $ne: "cancelled" } } },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]),
      Order.find().sort({ createdAt: -1 }).limit(5),
      Product.find({ stock: { $lt: 30 }, status: "active" }),
    ]);

    const revenue = totalRevenue[0]?.total || 0;

    return NextResponse.json({
      success: true,
      data: {
        totalProducts,
        activeProducts,
        totalOrders,
        totalRevenue: revenue,
        recentOrders,
        lowStockProducts,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
