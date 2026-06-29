import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { projects } from "../data/project";

function Projects() {
  return (
    <div className="bg-[#131313] min-h-screen text-white">
      <Navbar />

      <section id="projects" className="max-w-7xl mx-auto px-6 pt-32 pb-20">

        {/* Heading */}
        <div className="bg-[#1B1F27] rounded-xl py-8 mb-10">
          <h1 className="text-center text-6xl font-black uppercase">
            Projects
          </h1>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

          {projects.map((project) => (

            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="group"
            >

              <div className="bg-[#1B1F27] rounded-xl overflow-hidden hover:-translate-y-2 duration-300">

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">

                  <h2 className="text-2xl font-bold">
                    {project.title}
                  </h2>

                  <p className="text-[#D8FF2A] text-sm mt-1">
                    {project.category}
                  </p>

                  <p className="text-gray-400 text-sm mt-3 leading-6">
                    {project.description}
                  </p>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </section>

      <Footer />
    </div>
  );
}

export default Projects;