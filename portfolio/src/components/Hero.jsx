import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#131313]"
    >
      {/* Huge Background Text */}

      <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none">

        <h1
          className="
          stroke-text
          uppercase
          font-black
          text-[100px]
          md:text-[180px]
          lg:text-[250px]
          leading-none
          whitespace-nowrap
          "
        >
          UI DESIGNER
        </h1>

        <h1
          className="
          stroke-text
          uppercase
          font-black
          text-[100px]
          md:text-[180px]
          lg:text-[250px]
          leading-none
          -mt-8
          whitespace-nowrap
          "
        >
          FRONTEND
        </h1>

        <h1
          className="
          stroke-text
          uppercase
          font-black
          text-[100px]
          md:text-[180px]
          lg:text-[250px]
          leading-none
          -mt-8
          whitespace-nowrap
          "
        >
          DEVELOPER
        </h1>

      </div>

      {/* Foreground */}

      <div className="relative z-10 text-center">

        <p className="text-[#D8FF2A] text-xl mb-2">
          Hey There I'm
        </p>

        <h1 className="uppercase font-black text-[#D8FF2A] text-[120px] md:text-[180px] lg:text-[220px] leading-none">
          RAHUL
        </h1>

        <p className="text-gray-300 mt-2">
          Currently Studying Computer Science
          <br />
          and Engineering
        </p>

        <div className="flex justify-center gap-6 mt-6 text-4xl text-[#D8FF2A]">

          <a href="#">
            <FaLinkedin />
          </a>

          <a href="#">
            <FaGithub />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Hero;