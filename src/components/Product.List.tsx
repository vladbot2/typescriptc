import React, { useState } from "react";
import ProductCard from "./ProductCard";
import type { Product, Category } from "./ProductCard"


export default function ProductList() {
const [products, setProducts] = useState<Product[]>([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<Category>("electronics");

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price) return;

    setProducts([
      ...products,
      { id: Date.now(), title, price: Number(price), category }
    ]);

    setTitle("");
    setPrice("");
    setCategory("electronics");
  };

  const deleteProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="container">
      <h1>Product Catalog</h1>

      <form onSubmit={addProduct} className="form">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value as Category)}
        >
          <option value="electronics">Electronics</option>
          <option value="clothes">Clothes</option>
          <option value="books">Books</option>
        </select>
        <button type="submit">Add</button>
      </form>

      <div className="grid">
        {products.map(p => (
          <ProductCard key={p.id} product={p} onDelete={deleteProduct} />
        ))}
      </div>
    </div>
  );
}
