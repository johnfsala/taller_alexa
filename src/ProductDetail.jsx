import { useParams, useNavigate } from "react-router-dom";

function ProductDetail({cart, setCart}) {

    const { id } = useParams();
    const navigate = useNavigate();

    const product = products.find(p => p.id === Number(id));

    if (!product) {
        return <div>Producto no encontrado</div>;
    }

    const addToCart = () => {
    setCart([...cart, product]);
    navigate("/cart");
    };

    return (
        <div>
            <h1>Detalle del producto {id}</h1>;
            <p>ID: {product.id}</p>
            <p>Nombre: {product.name}</p>
            <p>Precio: ${product.price}</p>

            <button onClick={addToCart}>Agregar al carrito</button>
        </div>
    )
}
export default ProductDetail;