import React from "react";

function Header({ cartCount, search, setSearch }) {
  return (
    <>
      <div className="header">

        <h1 className="logo">Amazon</h1>

        <input
          type="text"
          placeholder="Search Amazon"
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <h2 className="cart">
          🛒 Cart ({cartCount})
        </h2>

      </div>

      <div className="menu">
        <p>All</p>
        <p>Mobiles</p>
        <p>Fashion</p>
        <p>Electronics</p>
        <p>Home</p>
        <p>Books</p>
      </div>
    </>
  );
}

export default Header;