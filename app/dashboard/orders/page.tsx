"use client";

import { useOrders } from "@/lib/hooks/useOrders";
import DataTable from "@/components/DataTable";

export default function OrdersPage() {
  const { data: orders, isLoading } = useOrders();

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

  const columns = [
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-lg text-gray-600">Loading orders...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
        <p className="mt-1 text-sm text-gray-600">
          View and manage customer orders
        </p>
      </div>

      {orders && orders.length > 0 ? (
        <DataTable data={orders} columns={columns} />
      ) : (
        <div className="rounded-lg bg-white p-12 text-center shadow-sm">
          <p className="text-gray-600">No orders found.</p>
        </div>
      )}
    </div>
  );
}