import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";


function About() {
  return (
    <section
      id="about"
      className="bg-[#131313] py-24 px-5"
    >
      <div className="max-w-5xl mx-auto">

        <div className="bg-[#D8FF2A] rounded-xl px-8 md:px-14 py-12 shadow-lg">

          {/* Heading */}
          <h2 className="text-center text-[#131313] font-black uppercase text-5xl md:text-6xl tracking-tight">
            About
          </h2>

          {/* Description */}
          <p className="text-[#131313] text-center max-w-3xl mx-auto mt-8 leading-8 text-[15px] md:text-lg">
            Hi there! I'm Rahul, a third-year Computer Science student passionate about creating modern web experiences.
            I specialize in UI/UX design, frontend development,
            and responsive web applications.
            I have experience with React, Tailwind CSS,
            JavaScript, Node.js, SQL and Git.
            Beyond coding, I enjoy graphic design,
            photography, and exploring creative ideas
            that bring digital products to life.
          </p>

          <div className="flex justify-end mt-10">
  <Link to="/about">
    <button
      className="
        bg-[#131313]
        text-[#D8FF2A]
        px-6 py-3
        rounded-md
        flex items-center gap-2
        hover:scale-105
        transition
        duration-300
      "
    >
      More...
      <FaArrowRight size={12} />
    </button>
  </Link>
</div>

        </div>

      </div>
    </section>
  );
}

export default About;