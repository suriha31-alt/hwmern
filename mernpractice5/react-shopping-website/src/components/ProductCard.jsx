function ProductCard(props) {
  return (
    <div className="product-card">
      <img src={props.image} alt={props.name} />

      <h3>{props.name}</h3>

      <p>{props.description}</p>

      <h2>₹{props.price}</h2>

      <button onClick={props.onAdd}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
