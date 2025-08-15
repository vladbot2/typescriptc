import React, { useState } from "react";
import ProductCard from "./components/ProductCard";
import type { Product, Category } from "./components/ProductCard";
import ProductList from "./components/Product.List";

import "./index.css";

export default function App() {
  return(
      <ProductList />
  ) 
}