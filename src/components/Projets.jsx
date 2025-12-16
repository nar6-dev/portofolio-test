import React from "react";

import img1 from "../assets/projects/1.png";
import img2 from "../assets/projects/2.png";
import img3 from "../assets/projects/3.png";
import img4 from "../assets/projects/4.png";
import img5 from "../assets/projects/5.png";
import img6 from "../assets/projects/6.png";
import { Video } from "lucide-react";

const projets = [
  {
    id: 1,
    title: "Gestionnaire de tâches ",
    description:
      " Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, ratione.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    demolink: "#",
    image: img1,
  },
  {
    id: 2,
    title: "Plateforme E-commerce ",
    description:
      " Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, ratione.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    demolink: "#",
    image: img2,
  },
  {
    id: 3,
    title: "Portfolio  ",
    description:
      " Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, ratione.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    demolink: "#",
    image: img3,
  },
  {
    id: 4,
    title: "Application de chat en temps réel ",
    description:
      " Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, ratione.",
    technologies: ["React", "Node.js", "Tailwind CSS"],
    demolink: "#",
    image: img4,
  },
  {
    id: 5,
    title: "Système de réservation des salles ",
    description:
      " Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, ratione.",
    technologies: ["React", "Node.js", "Tailwind CSS"],
    demolink: "#",
    image: img5,
  },
  {
    id: 6,
    title: "Analyseur de sentiment",
    description:
      " Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, ratione.",
    technologies: ["React", "Node.js", "Tailwind CSS"],
    demolink: "#",
    image: img6,
  },
];

const Projets = () => {
  return (
    <div id="Projets">
      <div className="mt-20">
        <h1 className="   uppercase font-bold text-center text-3xl mb-10">
          Mes projets
        </h1>
      </div>
      <div className=" grid md:grid-cols-3 gap-4 ">
        {projets.map((projet) => (
          <div
            key={projet.id}
            className="bg-base-300 p-5 h-fit rounded-xl shadow-lg"
          >
            {" "}
            <img
              src={projet.image}
              alt={projet.title}
              className="object-cover h-56 w-full rounded-xl "
            />
            <div>
              <h1 className=" my-2 font-bold">{projet.title}</h1>

              <p className="text-sm"> {projet.description} </p>
            </div>
            <div className=" flex flex-wrap gap-2 my-3">
              {projet.technologies.map((tech) => (
                <span className="badge badge-primary badge-sm">{tech} </span>
              ))}
            </div>
            <div className="flex ">
              <a
                className="btn btn-accent md:btn-secondary  w-1/3 "
                href={projet.demolink}
              >
                {" "}
                Demo
                <Video />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projets;
