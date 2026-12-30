"use client";

import { useRouter } from "next/navigation";
import ProductForm from "@/custom_components/ProductForm";
import { api } from "@/lib/api";

export default function NewProductPage() {
  const router = useRouter();

  async function handleCreate(payload: Record<string, unknown>) {
    await api.post("/products", payload);
    router.push("/products");
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Add Product</h1>
      <ProductForm
        submitLabel="Create Product"
        onSubmit={handleCreate}
        omitEmptyOptionals={true}
      />
    </section>
  );
}