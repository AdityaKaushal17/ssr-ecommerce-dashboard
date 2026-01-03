import { useQuery } from "@tanstack/react-query";

export interface Order {
  _id: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  productId: string;
  productName: string;
  amount: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt?: string;
  updatedAt?: string;
}

const API_BASE = "/api/orders";

// Fetch all orders
export function useOrders(status?: string) {
  return useQuery<Order[]>({
    queryKey: ["orders", status],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (status) params.append("status", status);

      const response = await fetch(`${API_BASE}?${params.toString()}`);
      const data = await response.json();
      if (!data.success) throw new Error(data.error);
      return data.data;
    },
  });
}
