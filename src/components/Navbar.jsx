
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <NavLink className="logo" to="/">
        HANCEL<span>.DEV</span>
      </NavLink>

      <nav className="nav-links">
        <NavLink to="/" end>
          Inicio
        </NavLink>

        <NavLink to="/sobre-mi">
          Sobre mí
        </NavLink>

        <NavLink to="/tecnologias">
          Tecnologías
        </NavLink>

        <NavLink to="/proyectos">
          Proyectos
        </NavLink>

        <NavLink to="/servicios">
          Servicios
        </NavLink>

        <NavLink to="/certificados">
          Certificados
        </NavLink>
      </nav>

      <NavLink className="nav-contact" to="/contacto">
        Contacto <span>↗</span>
      </NavLink>
    </header>
  );
}

export default Navbar;
