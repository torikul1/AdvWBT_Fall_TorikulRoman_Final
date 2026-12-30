"use client";

import { useState } from "react";
import { api, extractErrorMessages } from "@/lib/api";

type PriceStockFormProps = {
  productId: number | string;
  initialPrice: number | string;
  initialStock: number;
  onUpdated: () => Promise<void> | void;
};

export default function PriceStockForm({
  productId,
  initialPrice,
  initialStock,
  onUpdated,
}: PriceStockFormProps) {
  const [price, setPrice] = useState(String(initialPrice));
  const [stock, setStock] = useState(String(initialStock));
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    setErrors([]);
    setSaving(true);

    try {
      await api.patch(`/products/${productId}`, {
        price: Number(price),
        stock: Number(stock),
      });
      await onUpdated();
    } catch (err) {
      setErrors(extractErrorMessages(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleUpdate} className="space-y-3 rounded border bg-gray-50 p-4">
      <h2 className="font-semibold">Quick Price & Stock Update (PATCH)</h2>

      {errors.length > 0 && (
        <div className="rounded border border-red-300 bg-red-50 p-2 text-sm text-red-700">
          {errors.join(", ")}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <input
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="rounded border bg-white px-3 py-1.5"
          placeholder="Price"
        />
        <input
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="rounded border bg-white px-3 py-1.5"
          placeholder="Stock"
        />
        <button
          type="submit"
          disabled={saving}
          className="rounded bg-blue-600 px-4 py-1.5 text-white disabled:opacity-50"
        >
          {saving ? "Updating..." : "Update"}
        </button>
      </div>
    </form>
  );
}