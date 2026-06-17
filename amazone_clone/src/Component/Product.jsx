import React from "react";

function Product({ product, addToCart }) {
  return (
    <div className="product">

      <img
        src={product.image}
        alt={product.name}
      />

      <h2>{product.name}</h2>

      <h3>₹ {product.price}</h3>

      <button
        onClick={() => addToCart(product.name)}
      >
        Add To Cart
      </button>

    </div>
  );
}

export default Product;