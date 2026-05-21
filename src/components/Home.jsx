import React from "react";
import img from "../assets/profil/img.jpg";
import { Mail } from "lucide-react";

const Home = () => {
  return (
    <div id="Home">
      <div className=" flex flex-col-reverse md:flex-row justify-center items-center md:my-32 my-10  ">
        <div className="flex flex-col">
          <h1 className="text-3xl md:text-2xl font-bold text-center md:text-left mt-4 md:mt-0">
            Bonjour, <br /> je suis{" "}
            <p>
              {" "}
              Adjovi
              <span className="text-primary">dev</span>
            </p>
          </h1>
          <p className="my-4 text-center md:text-left  ">
            Je suis un développeur fullstack <br /> avec 5 ans d'expériences,
            utulisant React <br />
            et Node.js. Contactez-moi si vous avez besoin de mes services.
          </p>
          <a href="" className="btn btn-primary md:w-fit">
            <Mail className="w-5 h-5" /> Contactez-moi
          </a>
        </div>
        <div className=" md:ml-60 ">
          <img src="./img.jpg" alt="" />
          <img
            src={img}
            alt="Une image"
            className="w-96 h-96 object-cover border-5 border-primary shadow-xl "
            style={{
              borderRadius: "70% 50% 50% 50% / 70% 50% 50% 50% ",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
