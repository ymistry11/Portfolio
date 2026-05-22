import React from "react";
import "./nav.css";
import { AiOutlineHome } from "react-icons/ai";
import { AiOutlineUser } from "react-icons/ai";
import { BsBook } from "react-icons/bs";
import { GoProject } from "react-icons/go";
import { AiOutlineContacts } from "react-icons/ai";
import { useState } from "react";

const Nav = () => {
  const [activeNav, setActiveNav] = useState("#top");
  return (
    <nav>
      <a
        href="#top"
        onClick={() => setActiveNav("#top")}
        aria-label="Home"
        className={activeNav === "#top" ? "active" : ""}
      >
        <AiOutlineHome />
      </a>
      <a
        href="#about"
        onClick={() => setActiveNav("#about")}
        aria-label="About"
        className={activeNav === "#about" ? "active" : ""}
      >
        <AiOutlineUser />
      </a>
      <a
        href="#experience"
        onClick={() => setActiveNav("#experience")}
        aria-label="Experience"
        className={activeNav === "#experience" ? "active" : ""}
      >
        <BsBook />
      </a>
      <a
        href="#portfolio"
        onClick={() => setActiveNav("#portfolio")}
        aria-label="Portfolio"
        className={activeNav === "#portfolio" ? "active" : ""}
      >
        <GoProject />
      </a>
      <a
        href="#contact"
        onClick={() => setActiveNav("#contact")}
        aria-label="Contact"
        className={activeNav === "#contact" ? "active" : ""}
      >
        <AiOutlineContacts />
      </a>
    </nav>
  );
};

export default Nav;
