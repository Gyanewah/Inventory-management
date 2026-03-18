// src/app/(dashboard)/products/[id]/edit/page.tsx
import prisma from "@/lib/prisma";
import ProductForm from "@/components/products/ProductForm";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
  });

  return {
    title: `Edit ${product?.name || "Product"} | Smart Inventory`,
  };
}

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;

  // Fetch the product to edit
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
    },
  });

  // If product doesn't exist, show 404
  if (!product) {
    notFound();
  }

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
        <h2 className="text-3xl font-bold tracking-tight">Edit Product</h2>
        <p className="text-gray-500">Update product information</p>
      </div>

      {/* Form with existing data */}
      <ProductForm
        categories={categories}
        initialData={{
          id: product.id,
          name: product.name,
          description: product.description || "",
          price: product.price.toString(),
          quantity: product.quantity.toString(),
          categoryId: product.categoryId,
        }}
      />
    </div>
  );
}
