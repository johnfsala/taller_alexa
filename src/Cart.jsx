import { useNavigate } from "react-router-dom";

const Cart = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div>
      <h2>Carrito</h2>
        {cart.map((p, i) => (
        <div key={i}>
          {p.name} - ${p.price}
        </div>
      ))}

      <p>Total: ${total}</p>

      <button onClick={() => setCart([])}>Vaciar carrito</button>
      <button onClick={() => navigate("/products")}>Seguir comprando</button>
    </div>
  );
};

export default Cart;
