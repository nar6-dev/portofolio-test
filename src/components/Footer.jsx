import React from "react";
import { Cuboid, Facebook, X, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center p-10">
        <aside>
          <Cuboid className="w-10 h-10" />

          <p className="font-bold">
            ADJOVI <span className="text-primary">DEV</span>
          </p>
          <p>
            Copyright © {new Date().getFullYear()} - Tous les droits sont
            réservés
          </p>
        </aside>
        <nav>
          <div className="grid grid-flow-col gap-4">
            <a href="https://x.com" target="_blank" rel="noopener noreferrer">
              <X />
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Youtube />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook />
            </a>
          </div>
        </nav>
      </footer>
    </div>
  );
};

export default Footer;
