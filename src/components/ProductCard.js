function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title.slice(0, 40)}...</h3>
      <p>₹ {product.price}</p>
    </div>
  );
}

export default ProductCard;
