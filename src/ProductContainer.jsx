import React, { useState, useEffect } from "react";
import ProductList from "./ProductList";
import Skeleton from "./Skeleton";

const fetchTracker = () => {
  let count = 0;
  return () => ++count;
};

const track = fetchTracker();

function ProductContainer() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const getProducts = async () => {
    console.log("Fetch attempt:", track());

    const data = await fetch("https://fakestoreapi.com/products")
      .then(res => res.json());

    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    getProducts();
  }, []);

  return loading ? <Skeleton/> : <ProductList products={products}/>;
}

export default ProductContainer;