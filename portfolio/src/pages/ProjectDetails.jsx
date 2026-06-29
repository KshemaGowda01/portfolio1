import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { projects } from "../data/project";

import {
  FaArrowLeft,
  FaGithub,
  FaCss3Alt,
} from "react-icons/fa";

import { HiOutlineExternalLink } from "react-icons/hi";

import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiSocketdotio,
} from "react-icons/si";

function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find(
    (item) => item.id === Number(id)
  );

  if (!project) {
    return (
      <div className="min-h-screen bg-[#131313] flex items-center justify-center text-white text-3xl">
        Project Not Found
      </div>
    );
  }

  return (
    <div className="bg-[#131313] text-white min-h-screen">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 pt-32 pb-20">

        {/* Back Button */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 bg-[#1B1F27] px-4 py-2 rounded-lg hover:bg-[#242a36] transition"
        >
          <FaArrowLeft />
          Back
        </Link>

    {/* Image + Content */}
<div className="flex flex-col lg:flex-row gap-10 mt-8 items-center">

  {/* Left Side Image */}
  <div className="lg:w-[58%] w-full">
    <div className="bg-gradient-to-r from-lime-500/40 to-lime-900/40 p-4 rounded-xl">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-[400px] object-cover rounded-lg"
      />
    </div>
  </div>

  {/* Right Side Content */}
  <div className="lg:w-[42%] w-full">

    <h1 className="text-5xl font-bold mb-2">
      {project.title}
    </h1>

    <h3 className="text-[#D8FF2A] text-xl font-semibold mb-5">
      {project.category}
    </h3>

    <p className="text-gray-400 leading-7 text-[15px]">
      This project is a modern{" "}
      <span className="text-white font-medium">
        {project.title}
      </span>{" "}
      developed using the latest frontend technologies including
      React, JavaScript and Tailwind CSS.
      It was designed with a strong focus on clean UI,
      smooth user experience and responsive layouts.
      The application demonstrates reusable component
      architecture, optimized performance and interactive
      animations while following modern development practices.
      Users can navigate effortlessly through the interface,
      experience seamless transitions and enjoy a visually
      This project showcases my ability to transform UI
      designs into fully responsive web applications.
    </p>

    {/* Tech Stack */}
    <h3 className="text-white text-2xl font-bold mt-6 mb-4">
      Tech Stack
    </h3>

    <div className="flex gap-4 text-4xl mb-6">
      {project.tech.includes("React") && (
        <SiReact className="text-cyan-400" />
      )}

      {project.tech.includes("JavaScript") && (
        <SiJavascript className="text-yellow-400" />
      )}

      {project.tech.includes("Tailwind CSS") && (
        <SiTailwindcss className="text-cyan-400" />
      )}

      {project.tech.includes("CSS") && (
        <FaCss3Alt className="text-blue-500" />
      )}

      {project.tech.includes("Node.js") && (
        <SiNodedotjs className="text-green-500" />
      )}

      {project.tech.includes("MongoDB") && (
        <SiMongodb className="text-green-600" />
      )}

      {project.tech.includes("Socket.IO") && (
        <SiSocketdotio className="text-white" />
      )}
    </div>

    {/* Buttons */}
    <div className="flex gap-4">
      <a
        href={project.demo}
        target="_blank"
        rel="noreferrer"
        className="flex-1 bg-[#D8FF2A] text-black py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
      >
        <HiOutlineExternalLink />
        Demo
      </a>

      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="flex-1 bg-[#D8FF2A] text-black py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
      >
        <FaGithub />
        GitHub
      </a>
    </div>

  </div>

</div>

        {/* Features */}
        <div className="bg-[#151c27] rounded-xl p-8 mt-10">

          <h2 className="text-[#D8FF2A] text-4xl font-bold mb-6">
            Main Features
          </h2>

          <div className="space-y-5">

            {project.features.map((feature, index) => (
              <div key={index}>

                <h3 className="font-bold text-xl">
                  • {feature.title}
                </h3>

                <p className="text-gray-400 mt-2 leading-7">
                  {feature.description}
                </p>

              </div>
            ))}

          </div>
        </div>

      </section>

      <Footer />
    </div>
  );
}

export default ProjectDetails;