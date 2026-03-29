import { useState } from "react";
import { Link } from "wouter";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { logotext } from "../content_option";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    document.body.classList.toggle("ovhidden");
  };

  const handleClose = () => {
    setIsOpen(false);
    document.body.classList.remove("ovhidden");
  };

  return (
    <>
      <header className="site__header">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <Link href="/" className="navbar-brand nav_ac">
            {logotext}
          </Link>
          <div style={{ display: "flex", alignItems: "center" }}>
            <ThemeToggle />
            <button className="menu__button" onClick={handleToggle}>
              {isOpen ? <VscClose /> : <VscGrabber />}
            </button>
          </div>
        </div>

        <div className={`site__navigation ${isOpen ? "menu__opend" : ""}`}>
          <div className="bg__menu" style={{ height: "100%" }}>
            <div className="menu__wrapper">
              <div className="menu__container">
                <ul className="the_menu main__menu_ul">
                  <li className="menu_item">
                    <Link href="/" onClick={handleClose}>Home</Link>
                  </li>
                  <li className="menu_item">
                    <Link href="/portfolio" onClick={handleClose}>Portfolio</Link>
                  </li>
                  <li className="menu_item">
                    <Link href="/about" onClick={handleClose}>About</Link>
                  </li>
                  <li className="menu_item">
                    <Link href="/contact" onClick={handleClose}>Contact</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Border frames */}
      <div className="br-top"></div>
      <div className="br-bottom"></div>
      <div className="br-right"></div>
      <div className="br-left"></div>
    </>
  );
}
