import { Link } from "react-router-dom";
import "./navbar.css";
import"./1.css";
// import CrudApp from "./CrudApp";

const Navbar = () => {
  return (
    
    <nav className="navbar">
      <div className="navbar-left">
        {/* Logo */}
        <img src="/images/Logo.png" alt="Logo" className="logo" />

        {/* Navigation Links */}
        <div className="nav-links" id="navlinks">
          <Link to="/series" style={{ color: "#fff", marginRight: "10px" }}>
            Series
          </Link>
          <Link to="/film" style={{ color: "#fff", marginRight: "10px" }}>
            Film
          </Link>
           {/* <Link to="/CrudApp" style={{ color: "#fff", marginRight: "10px" }}>
            Function
          </Link> */}

          <Link to="/daftar-saya" style={{ color: "#fff", marginRight: "10px" }}>
            Daftar Saya
          </Link>
          <a href="/CrudApp">Crudapp</a>
          <a href="/Api">Api</a>
          <Link to="/login" style={{ color: "#fff", marginRight: "10px" }}>
            Login
          </Link>
          <Link to="/register" style={{ color: "#fff" }}>
            Sign Up
          </Link>
        </div>
      </div>

      {/* Profile Dropdown */}
      <div className="profile-dropdown" id="profileDropdown">
        <img
          src="/images/fotoprofil.png"
          alt="Profile"
          className="profile-icon"
        />
        <div className="dropdown-menu" id="dropdownMenu">
          <a href="#">👤 Profil Saya</a>
          <a href="#">⭐ Ubah Premium</a>
          <a href="#">🚪 Keluar</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
