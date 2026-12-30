import { products } from "@/data/products";

export default function HomePage() {
  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.isActive).length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Product Inventory Dashboard</h1>
        <p className="mt-1 text-gray-600">
          Simple catalog overview built with Next.js App Router.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border bg-white p-4">
          <p className="text-sm text-gray-500">Total Products</p>
          <p className="mt-1 text-2xl font-bold">{totalProducts}</p>
        </div>
        <div className="rounded-lg border bg-white p-4">
          <p className="text-sm text-gray-500">Active Products</p>
          <p className="mt-1 text-2xl font-bold">{activeProducts}</p>
        </div>
        <div className="rounded-lg border bg-white p-4">
          <p className="text-sm text-gray-500">Total Stock</p>
          <p className="mt-1 text-2xl font-bold">{totalStock}</p>
        </div>
      </div>
    </section>
  );
}