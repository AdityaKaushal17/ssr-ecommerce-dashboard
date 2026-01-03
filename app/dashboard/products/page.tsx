"use client";

import { useState } from "react";
import { useProducts, useDeleteProduct } from "@/lib/hooks/useProducts";
import DataTable from "@/components/DataTable";
import ProductModal from "@/components/ProductModal";

export default function ProductsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const { data: products, isLoading } = useProducts();
  const deleteProduct = useDeleteProduct();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const handleEdit = (product: any) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct.mutateAsync(id);
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const columns = [
    { key: "_id", label: "ID" },
    { key: "name", label: "Product Name" },
    {
      key: "price",
      label: "Price",
      render: (product: any) => formatCurrency(product.price),
    },
    { key: "stock", label: "Stock" },
    { key: "category", label: "Category" },
    {
      key: "status",
      label: "Status",
      render: (product: any) => (
        <span
          className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
            product.status === "active"
              ? "bg-green-100 text-green-800"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {product.status}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (product: any) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(product)}
            className="text-blue-600 hover:text-blue-800"
          >
            Edit
          </button>
          <button
            onClick={() => handleDelete(product._id)}
            className="text-red-600 hover:text-red-800"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-lg text-gray-600">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your product inventory
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Add Product
        </button>
      </div>

      {products && products.length > 0 ? (
        <DataTable data={products} columns={columns} />
      ) : (
        <div className="rounded-lg bg-white p-12 text-center shadow-sm">
          <p className="text-gray-600">No products found. Create your first product!</p>
        </div>
      )}

      {isModalOpen && (
        <ProductModal
          product={selectedProduct || undefined}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}