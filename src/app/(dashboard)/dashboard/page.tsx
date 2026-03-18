// app/(dashboard)/dashboard/page.tsx
import prisma from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, AlertTriangle, DollarSign, TrendingUp } from "lucide-react";

export const metadata = {
  title: "Dashboard | Smart Inventory",
  description: "Inventory management overview",
};

export default async function DashboardPage() {
  // Fetch data from database (runs on server)
  const totalProducts = await prisma.product.count();

  const lowStockProducts = await prisma.product.count({
    where: {
      quantity: {
        lt: 10, // less than 10
      },
    },
  });

  const products = await prisma.product.findMany();

  // Calculate total inventory value
  const totalValue = products.reduce((sum, product) => {
    return sum + product.price * product.quantity;
  }, 0);

  // Get sales count (this month)
  const salesThisMonth = await prisma.sale.count({
    where: {
      createdAt: {
        gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      },
    },
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-gray-500">Overview of your inventory and sales</p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Products Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Products
            </CardTitle>
            <Package className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
            <p className="text-xs text-gray-500">Items in inventory</p>
          </CardContent>
        </Card>

        {/* Low Stock Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Low Stock Items
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lowStockProducts}</div>
            <p className="text-xs text-gray-500">Need restocking</p>
          </CardContent>
        </Card>

        {/* Total Value Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Inventory Value
            </CardTitle>
            <DollarSign className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{totalValue.toFixed(2)}</div>
            <p className="text-xs text-gray-500">Total stock value</p>
          </CardContent>
        </Card>

        {/* Sales This Month Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Sales This Month
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{salesThisMonth}</div>
            <p className="text-xs text-gray-500">Transactions recorded</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Section (placeholder for now) */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500">
            No recent activity. Start by adding products!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
