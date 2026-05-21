import { LetterText } from "lucide-react";
import { CalendarSync } from "lucide-react";
import { Paintbrush } from "lucide-react";
import img from "../assets/profil/img.jpg";
const aboutSections = [
  {
    id: 1,
    title: "Développeur frontend",
    description: "Je suis un développeur frontend avec une bonne expérience.",
    icon: <LetterText className="text-primary scale-150" />,
  },
  {
    id: 2,
    title: "Développeur backend",
    description:
      "Je maitrîse les bases de développement backend pour créer des APIs robustes.",
    icon: <CalendarSync className="text-primary scale-150" />,
  },
  {
    id: 3,
    title: "Passionné de l'UI/UX",
    description: " Je crée des interfaces utilisateurs.",
    icon: <Paintbrush className="text-primary scale-150" />,
  },
];

const About = () => {
  return (
    <div className=" bg-base-300 mb-10 p-5 md:mb-32" id="About">
      <div>
        <h1 className="   uppercase font-bold text-center text-3xl mb-10">
          A propos
        </h1>
      </div>
      <div className="md:h-screen flex justify-center items-center">
        <div className=" hidden md:block">
          <img src={img} alt="" className="  w-96 object-cover rounded-xl" />
        </div>

        <div className="md:ml-4 space-y-4">
          {aboutSections.map((section) => (
            <div
              key={section.id}
              className="flex flex-col md:flex-row items-center bg-base-100 p-5 rounded-xl md:w-96 shadow-xl"
            >
              <div className="mb-2 md:mb-0">{section.icon} </div>
              <div className="md:ml-4 text-center md:text-left">
                <h2 className="text-xl font-bold mb-1">{section.title}</h2>
                <p className="text-sm">{section.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
