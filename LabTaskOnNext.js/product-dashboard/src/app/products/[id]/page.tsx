import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

type ProductDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = await params;
  const product = products.find((item) => String(item.id) === id);

  if (!product) {
    notFound();
  }

  return (
    <section className="space-y-4 rounded-lg border bg-white p-6">
      <Link href="/products" className="text-sm font-medium text-blue-600 underline">
        Back to products
      </Link>

      <h1 className="text-2xl font-bold">{product.name}</h1>
      <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-gray-500">ID</dt>
          <dd>{product.id}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Category</dt>
          <dd>{product.category}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Price</dt>
          <dd>${Number(product.price).toFixed(2)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Stock</dt>
          <dd>{product.stock}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Status</dt>
          <dd>{product.isActive ? "Active" : "Inactive"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Description</dt>
          <dd>{product.description ?? "No description"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Created At</dt>
          <dd>{product.createdAt}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Updated At</dt>
          <dd>{product.updatedAt}</dd>
        </div>
      </dl>
    </section>
  );
}