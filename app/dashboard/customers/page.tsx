"use client";

import { useQuery } from "@tanstack/react-query";
import DataTable from "@/components/DataTable";

export default function CustomersPage() {
  const { data: orders, isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const response = await fetch("/api/orders");
      const data = await response.json();
      if (!data.success) throw new Error(data.error);
      return data.data;
    },
  });

  // Aggregate customers from orders
  const customers = orders
    ? Object.values(
        orders.reduce((acc: any, order: any) => {
          const email = order.customerEmail;
          if (!acc[email]) {
            acc[email] = {
              _id: email,
              name: order.customerName,
              email: order.customerEmail,
              totalOrders: 0,
              totalSpent: 0,
              lastOrderDate: order.createdAt,
            };
          }
          acc[email].totalOrders += 1;
          acc[email].totalSpent += order.amount;
          if (new Date(order.createdAt) > new Date(acc[email].lastOrderDate)) {
            acc[email].lastOrderDate = order.createdAt;
          }
          return acc;
        }, {})
      )
    : [];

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
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "totalOrders", label: "Total Orders" },
    {
      key: "totalSpent",
      label: "Total Spent",
      render: (customer: any) => formatCurrency(customer.totalSpent),
    },
    {
      key: "lastOrderDate",
      label: "Last Order",
      render: (customer: any) => formatDate(customer.lastOrderDate),
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-lg text-gray-600">Loading customers...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
        <p className="mt-1 text-sm text-gray-600">
          Manage your customer database
        </p>
      </div>

      {customers && customers.length > 0 ? (
        <DataTable data={customers} columns={columns} />
      ) : (
        <div className="rounded-lg bg-white p-12 text-center shadow-sm">
          <p className="text-gray-600">No customers found.</p>
        </div>
      )}
    </div>
  );
}