import { useQuery } from "@tanstack/react-query";

export interface DashboardStats {
  totalProducts: number;
  activeProducts: number;
  totalOrders: number;
  totalRevenue: number;
  recentOrders: any[];
  lowStockProducts: any[];
}

export function useStats() {
  return useQuery<DashboardStats>({
    queryKey: ["stats"],
    queryFn: async () => {
      const response = await fetch("/api/stats");
      const data = await response.json();
      if (!data.success) throw new Error(data.error);
      return data.data;
    },
  });
}
