import { useState } from "react";
import logo from "../../assets/logo.svg";
import menu from "../../assets/menu-icon.svg";
import close from "../../assets/close-icon.svg";
import "../../assets/css/header.css";



const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
    <header className="header">
      <div className="container">
        <div className="header-inner">
            <div className="logo-main">
                <img src={logo} alt="Logo" />
            </div>
            <nav className={`header-right ${menuOpen ? "active" : ""}`} >
                <div className="close-icon" onClick={() => setMenuOpen(!menuOpen)}>
                    <img src={close} alt="close" />
                </div>
                <ul>
                    <li><a href="#">Book a treatment</a></li>
                    <li><a href="#">Purchase product</a></li>
                </ul>
            </nav>
            <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
                <img src={menu} alt="menu" />
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
