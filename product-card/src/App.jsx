import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import "./index.css";

function App() {
  return (
    <div className="app">
      <h1 className="title">Luxury Perfume</h1>

      <div className="card-grid">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}

export default App;
