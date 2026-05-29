import React from "react";
import "./footer.css";

import { BsLinkedin } from "react-icons/bs";
import { BsGithub } from "react-icons/bs";

const Footer = () => {
  return (
    <footer>
      <div className="footer__socials">
        <a
          href="https://www.linkedin.com/in/yash-mistry-b33600112"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary footer-btn"
          aria-label="LinkedIn Profile"
          style={{ alignItems: "center" }}
        >
          <BsLinkedin />
          <h4>LinkedIn</h4>
        </a>

        <a
          href="https://github.com/ymistry11"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary footer-btn"
          aria-label="GitHub Profile"
          style={{ alignItems: "center" }}
        >
          <BsGithub />
          <h4>GitHub</h4>
        </a>
      </div>

      <div className="footer_copyright">
        <small>&copy; Yash Mistry All rights reserved</small>
      </div>
    </footer>
  );
};

export default Footer;
