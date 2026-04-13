

function Fruits() {
  const fruits = ["Apple", "Banana", "Mango", "Orange"];

  return (
    <div className="container">
      {fruits.map((fruit, i) => (
        <div className="card" key={i}>
          <h3>{fruit}</h3>
        </div>
      ))}
    </div>
  );
}

export default(Fruits);