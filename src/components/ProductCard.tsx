import React from "react";

export type Category = "electronics" | "clothes" | "books";

export interface Product {
  id: number;
  title: string;
  price: number;
  category: Category;
}

type Props = {
  product: Product;
  onDelete: (id: number) => void;
};

export default function ProductCard({ product, onDelete }: Props) {
  return (
    <div className="card">
      <h3>{product.title}</h3>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category}</p>
      <button onClick={() => onDelete(product.id)}>Delete</button>
    </div>
  );
}
