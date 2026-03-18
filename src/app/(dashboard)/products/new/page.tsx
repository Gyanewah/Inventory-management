// app/(dashboard)/products/new/page.tsx
import prisma from "@/lib/prisma";
import ProductForm from "@/components/products/ProductForm";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Add Product | Smart Inventory",
  description: "Add a new product to inventory",
};

export default async function NewProductPage() {
  // Fetch categories for the dropdown
  const categories = await prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link
        href="/products"
        className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900"
      >
        <ChevronLeft className="h-4 w-4 mr-1" />
        Back to Products
      </Link>

      {/* Page Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Add Product</h2>
        <p className="text-gray-500">Add a new product to your inventory</p>
      </div>

      {/* Form */}
      <ProductForm categories={categories} />
    </div>
  );
}
