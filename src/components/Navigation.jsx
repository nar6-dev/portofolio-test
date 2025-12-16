import React from "react";
import { Cuboid } from "lucide-react";
const Navigation = () => {
  return (
    <div>
      <div className="flex justify-center md:justify-between items-center p-4">
        <a href="#" className="flex items-center font-bold md:text-xl">
          <Cuboid className="mr-1" />
          ADJOVI <span className="text-primary">DEV</span>
        </a>
        <ul className=" hidden md:flex space-x-4 uppercase font-bold text-3xl text-center">
          <li>
            <a href="#Home" className="btn btn-sm btn-ghost">
              Acceuil
            </a>
          </li>
          <li>
            <a href="#About" className="btn btn-sm btn-ghost">
              A propos
            </a>
          </li>
          <li>
            <a href="#Experiences" className="btn btn-sm btn-ghost">
              Mes Expériences
            </a>
          </li>
          <li>
            <a href="#Projets" className="btn btn-sm btn-ghost">
              Mes Projets
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navigation;
