
import React, { useState, useEffect } from "react";
import "./ProductList.css";

function ProductList() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);

  return (
    <div className="container">
      <h1>Product List Application</h1>

      <div className="product-list">
        {products.map((product) => (
          <div className="product-card" key={product.id}>

            <img src={product.thumbnail} alt={product.title} />

            <h2>{product.title}</h2>

            <p><b>Price:</b> ${product.price}</p>

            <p><b>Rating:</b> ⭐ {product.rating}</p>

          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
