import { FaArrowRight } from "react-icons/fa";
import {
  FaReact,
  FaJsSquare,
  FaCss3Alt,
  FaFigma,
} from "react-icons/fa";
import { Link } from "react-router-dom";

import { projects } from "../data/projects";

function icon(name) {
  switch (name) {
    case "React":
      return (
        <div className="bg-[#242A34] p-2 rounded-lg">
          <FaReact className="text-cyan-400 text-2xl" />
        </div>
      );

    case "JS":
      return (
        <div className="bg-[#242A34] p-2 rounded-lg">
          <FaJsSquare className="text-yellow-400 text-2xl" />
        </div>
      );

    case "CSS":
      return (
        <div className="bg-[#242A34] p-2 rounded-lg">
          <FaCss3Alt className="text-blue-500 text-2xl" />
        </div>
      );

    case "Figma":
      return (
        <div className="bg-[#242A34] p-2 rounded-lg">
          <FaFigma className="text-pink-500 text-2xl" />
        </div>
      );

    default:
      return null;
  }
}

function Projects() {
  return (
    <section id="projects" className="bg-[#131313] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="bg-[#1A1D23] rounded-2xl px-8 py-7 flex justify-between items-center mb-10">

          <h2 className="text-white text-5xl font-black">
            Recent Projects
          </h2>

          <Link
  to="/projects"
  className="flex items-center gap-2 text-white hover:text-[#D8FF2A] transition"
>
  See all
  <FaArrowRight />
</Link>

        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

          {projects.map((project) => (

            <div
              key={project.id}
              className="bg-[#1A1D23] rounded-2xl overflow-hidden hover:-translate-y-3 duration-300"
            >

              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">

                <h3 className="text-white text-3xl font-bold">
                  {project.title}
                </h3>

                <p className="text-[#D8FF2A] text-sm mt-1 font-semibold">
                  {project.category}
                </p>

                <p className="text-gray-400 mt-5 text-sm leading-7">
                  {project.description}
                </p>

                <div className="flex gap-3 mt-6">

                  {project.tech.map((item) => (
                    <div key={item}>
                      {icon(item)}
                    </div>
                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;