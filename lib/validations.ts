import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "Product name is required").min(2, "Product name must be at least 2 characters"),
  description: z.string().optional(),
  price: z.union([
    z.number().min(0, "Price must be positive"),
    z.string().transform((val) => {
      const num = parseFloat(val);
      if (isNaN(num)) throw new Error("Price must be a number");
      return num;
    }),
  ]),
  stock: z.union([
    z.number().int().min(0, "Stock cannot be negative"),
    z.string().transform((val) => {
      const num = parseInt(val, 10);
      if (isNaN(num)) throw new Error("Stock must be a number");
      return num;
    }),
  ]),
  category: z.string().min(1, "Category is required"),
  status: z.enum(["active", "inactive"]),
  image: z.union([z.string().url("Invalid image URL"), z.literal("")]).optional(),
});

export type ProductFormData = z.infer<typeof productSchema>;

export const orderSchema = z.object({
  customerName: z.string().min(1, "Customer name is required"),
  customerEmail: z.string().email("Invalid email address"),
  productId: z.string().min(1, "Product is required"),
  productName: z.string().min(1, "Product name is required"),
  amount: z.number().min(0, "Amount must be positive"),
  status: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]),
});

export type OrderFormData = z.infer<typeof orderSchema>;
