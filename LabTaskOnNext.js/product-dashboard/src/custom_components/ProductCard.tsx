import Link from "next/link";
import { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>{product.name}</h2>
        <span className={product.isActive ? styles.badgeActive : styles.badgeInactive}>
          {product.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <p className={styles.meta}>Category: {product.category}</p>
      <p className={styles.meta}>Price: ${Number(product.price).toFixed(2)}</p>
      <p className={styles.meta}>Stock: {product.stock}</p>
      <p className={styles.meta}>
        {product.description ? product.description : "No description"}
      </p>

      <Link href={`/products/${product.id}`} className={styles.link}>
        View details
      </Link>
    </article>
  );
}