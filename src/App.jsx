import React from "react";
import Home from "./components/Home";
import Navigation from "./components/Navigation";
import About from "./components/About";
import Experiences from "./components/Experiences";
import Projets from "./components/Projets";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <div className="p-5 md:px-[15%] ">
        <Navigation />
        <Home />
      </div>
      <About />

      <div className="p-5 md:px-[15%] ">
        <Experiences />
        <Projets />
      </div>
      <Footer />
    </div>
  );
};

export default App;
