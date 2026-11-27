import ProductCard from "./ProductCard";

function ProductList(props) {
  return (
    <div className="product-container">
      {props.products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          description={product.description}
          price={product.price}
          image={product.image}
          onAdd={() => props.onAdd(product)}
        />
      ))}
    </div>
  );
}

export default ProductList;
