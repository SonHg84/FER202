import { NavLink } from "react-router-dom";
import "../App.css";

function Header() {
  return (
    <nav>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/about" >About</NavLink>
      <NavLink to="/students">Students</NavLink>
    </nav>
  );
}

export default Header;