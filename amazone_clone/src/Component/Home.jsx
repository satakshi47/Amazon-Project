import React from "react";
import Product from "./Product";

function Home({ addToCart, search }) {
  const products = [
    {
      id: 1,
      name: "iPhone 15",
      price: 79999,
      image:
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
    },
    {
      id: 2,
      name: "Samsung S24",
      price: 69999,
      image:
        "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400",
    },
    {
      id: 3,
      name: "HP Laptop",
      price: 59999,
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
    },
    {
      id: 4,
      name: "Boat Headphones",
      price: 2999,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    },
    {
      id: 5,
      name: "Smart Watch",
      price: 4999,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    },
    {
      id: 6,
      name: "Gaming Mouse",
      price: 1499,
      image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400",
    },
    {
      id: 7,
      name: "Keyboard",
      price: 1999,
      image:
        "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400",
    },
    {
      id: 8,
      name: "Tablet",
      price: 24999,
      image:
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
    },
  ];

  return (
    <>
      {/* Banner */}

      <div className="banner">
        <img
  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400"
  alt="Amazon Banner"
/>

        <div className="banner-text">
          

          <h1>Amazon Sale</h1>

          <h2>Up To 70% OFF</h2>

          <p>
            Mobiles • Laptops • Fashion • Electronics
          </p>

          <button>Shop Now</button>
        </div>
      </div>

      {/* Categories */}

      <div className="category-row">
        <div className="category">
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=300"
            alt="electronics"
          />
          <h3>Electronics</h3>
        </div>

        <div className="category">
          <img
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300"
            alt="mobiles"
          />
          <h3>Mobiles</h3>
        </div>

        <div className="category">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=300"
            alt="fashion"
          />
          <h3>Fashion</h3>
        </div>

        <div className="category">
          <img
            src="https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=300"
            alt="home"
          />
          <h3>Home & Kitchen</h3>
        </div>
      </div>

      {/* Products */}

      <div className="home">
        {products
          .filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((item) => (
            <Product
              key={item.id}
              product={item}
              addToCart={addToCart}
            />
          ))}
      </div>
    </>
  );
}

export default Home;