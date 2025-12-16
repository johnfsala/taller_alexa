import { products, useNavigate } from "react-router-dom";

function Products() {
    
  const Products = () => {
  const navigate = useNavigate();

  const products = [
    { id: 1, name: "Laptop", price: 2500 },
    { id: 2, name: "Celular", price: 1200 },
    { id: 3, name: "Audífonos", price: 300 },
    { id: 4, name: "Teclado", price: 150 },
    { id: 5, name: "Mouse", price: 80 },
    { id: 6, name: "Monitor", price: 900 },
  ];

  const verDetalle = (id) => {
    navigate(`/products/${id}`);
  };

  

    return (
        <div>
            <h1>Lista de producto</h1>
             
      <h2>Productos</h2>

        {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Precio: ${product.price}</p>
          <button onClick={() => verDetalle(product.id)}>Ver detalle</button>
          <hr />
        </div>
        ))}
        </div>
    )
}
}
export default Products;