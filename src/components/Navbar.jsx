import { Link } from "react-router-dom";
import styleNavbar from "./Navbar.module.css";
import { useState, useEffect } from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";



const Navbar = () => {
  const {total} = useContext(CartContext)
  const [token, setToken] = useState(false);

  function registroProfil() {
    setToken(true);
  }

  function registroProfilII() {
    setToken(false);
  }

  return (
    <>
      <nav className={styleNavbar.Navbar}>
        <h2>pizzeria Mamma Mia♥</h2>

        <div>
          <Link to="/" onClick={registroProfilII}>
            Home
          </Link>

          {token ? (
            <>
              <Link to="/loginPage" className={styleNavbar.formulario}>
                Login
              </Link>
              <Link to="/registerPage" className={styleNavbar.formulario}>
                Registrer
              </Link>
            </>
          ) : (
            <>
              <Link to="/profile">Profile</Link>
              <button onClick={registroProfil} className={styleNavbar.ButtonI}>Iniciar sesion</button>
              <button disabled>Logout</button>
            </>
          )}
        </div>
        <Link to="/cart">Total ${total.toLocaleString("es-CL")}</Link>
      </nav>
    </>
  );
};

export default Navbar;
