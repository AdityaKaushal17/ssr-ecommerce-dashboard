"use client";

import { useStats } from "@/lib/hooks/useStats";
import StatCard from "@/components/StatCard";
import DataTable from "@/components/DataTable";
import { DollarSign, ShoppingCart, Users, Package, TrendingUp } from "lucide-react";
import { useOrders } from "@/lib/hooks/useOrders";

export default function DashboardClient() {
  const { data: stats, isLoading: statsLoading } = useStats();
  const { data: recentOrders } = useOrders();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString();
  };

  const orderColumns = [
    { key: "orderId", label: "Order ID" },
    { key: "customerName", label: "Customer" },
    { key: "productName", label: "Product" },
    {
      key: "amount",
      label: "Amount",
      render: (order: any) => formatCurrency(order.amount),
    },
    {
      key: "status",
      label: "Status",
      render: (order: any) => (
        <span
          className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
            order.status === "delivered"
              ? "bg-green-100 text-green-800"
              : order.status === "shipped"
              ? "bg-blue-100 text-blue-800"
              : order.status === "processing"
              ? "bg-yellow-100 text-yellow-800"
              : order.status === "pending"
              ? "bg-gray-100 text-gray-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {order.status}
        </span>
      ),
    },
    {
      key: "createdAt",
      label: "Date",
      render: (order: any) => formatDate(order.createdAt),
    },
  ];

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-lg text-red-600">Error loading dashboard data</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-gray-600">
          Welcome to your e-commerce dashboard
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          change="+12.5% from last month"
          changeType="positive"
          icon={<DollarSign className="h-8 w-8" />}
        />
        <StatCard
          title="Total Orders"
          value={stats.totalOrders}
          change="+8.2% from last month"
          changeType="positive"
          icon={<ShoppingCart className="h-8 w-8" />}
        />
        <StatCard
          title="Total Products"
          value={stats.activeProducts}
          change={`${stats.totalProducts} total`}
          changeType="positive"
          icon={<Package className="h-8 w-8" />}
        />
        <StatCard
          title="Active Products"
          value={stats.activeProducts}
          change="+2 new products"
          changeType="positive"
          icon={<Package className="h-8 w-8" />}
        />
      </div>

      {/* Recent Orders */}
      {recentOrders && recentOrders.length > 0 && (
        <div className="mt-8">
          <DataTable
            data={recentOrders.slice(0, 5)}
            columns={orderColumns}
            title="Recent Orders"
          />
        </div>
      )}

      {/* Low Stock Alert */}
      {stats.lowStockProducts && stats.lowStockProducts.length > 0 && (
        <div className="mt-8 rounded-lg bg-yellow-50 p-6">
          <div className="flex items-center">
            <TrendingUp className="h-5 w-5 text-yellow-600" />
            <h3 className="ml-2 text-lg font-semibold text-yellow-900">
              Low Stock Alert
            </h3>
          </div>
          <p className="mt-2 text-sm text-yellow-800">
            {stats.lowStockProducts.length} product(s) are running low on stock.
          </p>
          <ul className="mt-4 list-disc list-inside space-y-1 text-sm text-yellow-800">
            {stats.lowStockProducts.map((product: any) => (
              <li key={product._id || product.id}>
                {product.name} - Only {product.stock} left in stock
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
