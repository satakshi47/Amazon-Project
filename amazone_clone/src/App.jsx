import React, { useState } from "react";
import Header from "./Component/Header";
import Home from "./Component/Home";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const addToCart = (name) => {
    setCartCount(cartCount + 1);

    setMessage(`${name} Added To Cart ✅`);

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  return (
    <>
      {message && <div className="message">{message}</div>}

      <Header
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
      />

      <Home
        addToCart={addToCart}
        search={search}
      />
    </>
  );
}

export default App;