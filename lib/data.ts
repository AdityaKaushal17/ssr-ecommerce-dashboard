// Mock data for the dashboard

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  status: "active" | "inactive";
  image?: string;
}

export interface Order {
  id: string;
  customerName: string;
  product: string;
  amount: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  date: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  totalOrders: number;
  totalSpent: number;
  joinDate: string;
  status: "active" | "inactive";
}

export const mockProducts: Product[] = [
  { id: "1", name: "Wireless Headphones", price: 99.99, stock: 45, category: "Electronics", status: "active" },
  { id: "2", name: "Smart Watch", price: 249.99, stock: 30, category: "Electronics", status: "active" },
  { id: "3", name: "Laptop Stand", price: 39.99, stock: 0, category: "Accessories", status: "inactive" },
  { id: "4", name: "Mechanical Keyboard", price: 129.99, stock: 22, category: "Electronics", status: "active" },
  { id: "5", name: "USB-C Cable", price: 19.99, stock: 150, category: "Accessories", status: "active" },
  { id: "6", name: "Wireless Mouse", price: 49.99, stock: 67, category: "Accessories", status: "active" },
];

export const mockOrders: Order[] = [
  { id: "ORD-001", customerName: "John Doe", product: "Wireless Headphones", amount: 99.99, status: "delivered", date: "2024-01-15" },
  { id: "ORD-002", customerName: "Jane Smith", product: "Smart Watch", amount: 249.99, status: "shipped", date: "2024-01-16" },
  { id: "ORD-003", customerName: "Bob Johnson", product: "Mechanical Keyboard", amount: 129.99, status: "processing", date: "2024-01-17" },
  { id: "ORD-004", customerName: "Alice Williams", product: "USB-C Cable", amount: 19.99, status: "pending", date: "2024-01-18" },
  { id: "ORD-005", customerName: "Charlie Brown", product: "Wireless Mouse", amount: 49.99, status: "delivered", date: "2024-01-19" },
  { id: "ORD-006", customerName: "Diana Prince", product: "Smart Watch", amount: 249.99, status: "shipped", date: "2024-01-20" },
];

export const mockCustomers: Customer[] = [
  { id: "1", name: "John Doe", email: "john@example.com", totalOrders: 12, totalSpent: 1249.88, joinDate: "2023-06-15", status: "active" },
  { id: "2", name: "Jane Smith", email: "jane@example.com", totalOrders: 8, totalSpent: 899.92, joinDate: "2023-08-20", status: "active" },
  { id: "3", name: "Bob Johnson", email: "bob@example.com", totalOrders: 5, totalSpent: 449.95, joinDate: "2023-09-10", status: "active" },
  { id: "4", name: "Alice Williams", email: "alice@example.com", totalOrders: 15, totalSpent: 1899.85, joinDate: "2023-05-05", status: "active" },
  { id: "5", name: "Charlie Brown", email: "charlie@example.com", totalOrders: 3, totalSpent: 299.97, joinDate: "2023-11-12", status: "active" },
];

// Calculate dashboard statistics
export function getDashboardStats() {
  const totalRevenue = mockOrders
    .filter((order) => order.status !== "cancelled")
    .reduce((sum, order) => sum + order.amount, 0);

  const totalOrders = mockOrders.length;
  const totalCustomers = mockCustomers.length;
  const totalProducts = mockProducts.filter((p) => p.status === "active").length;

  const recentOrders = mockOrders.slice(0, 5);
  const lowStockProducts = mockProducts.filter((p) => p.stock < 30 && p.status === "active");

  return {
    totalRevenue,
    totalOrders,
    totalCustomers,
    totalProducts,
    recentOrders,
    lowStockProducts,
  };
}
