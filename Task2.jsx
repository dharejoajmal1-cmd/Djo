function Products() {
  const products = ["Shoes", "Watch", "Bag", "Phone", "Laptop"];

  return (
    <div>
      <h2>Products</h2>
      <ul>
        {products.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default(Products);