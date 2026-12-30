import Link from "next/link";

export default function NotFound() {
  return (
    <section className="space-y-3 rounded-lg border bg-white p-6">
      <h1 className="text-2xl font-bold">Page or Product Not Found</h1>
      <p className="text-gray-600">The requested item does not exist.</p>
      <Link href="/products" className="text-blue-600 underline">
        Back to products
      </Link>
    </section>
  );
}