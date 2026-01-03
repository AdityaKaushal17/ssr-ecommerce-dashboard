"use client";

import { useStats } from "@/lib/hooks/useStats";
import AnalyticsCharts from "@/components/AnalyticsCharts";

export default function AnalyticsPage() {
  const { data: stats, isLoading } = useStats();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-lg text-gray-600">Loading analytics...</div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-lg text-red-600">Error loading analytics</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="mt-1 text-sm text-gray-600">
          Insights into your business performance
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-600">Total Revenue</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {formatCurrency(stats.totalRevenue)}
          </p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-600">Total Orders</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {stats.totalOrders}
          </p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-600">Average Order Value</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {formatCurrency(
              stats.totalOrders > 0
                ? stats.totalRevenue / stats.totalOrders
                : 0
            )}
          </p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-600">Total Products</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {stats.activeProducts}
          </p>
        </div>
      </div>

      {/* Charts */}
      <AnalyticsCharts />
    </div>
  );
}