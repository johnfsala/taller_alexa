import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const navigate = useNavigate();

  const submit = () => {
    if (!name || !email || !password) return alert("Campos vacíos");
    
    navigate("/login");
  };

  return (
    <div>
      <h2>Registro</h2>

      <input placeholder="Nombre" onChange={e => setName(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />

      <button onClick={submit}>Crear cuenta</button>

      <p>¿Ya tienes cuenta? <Link to="/login">Login</Link></p>
    </div>
  );
};

export default Register;