import "./ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <div className="img-box">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="card-content">
        <h3>{product.name}</h3>
        <p className="brand">{product.brand}</p>
        <p className="size">{product.size}</p>
        <p className="rating">{product.rating}</p>

        <div className="price-row">
          <span className="price">{product.price}</span>
          <button>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
