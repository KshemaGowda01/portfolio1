import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaYoutube,
  FaDownload,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiNodedotjs,
  SiTailwindcss,
  SiReact,
  SiFigma,
  SiVite,
  SiQt,
} from "react-icons/si";

function About() {
  return (
    <div className="bg-[#131313] min-h-screen text-white">

      <Navbar />

      <section id="about" className="max-w-6xl mx-auto px-6 pt-32 pb-16">

        {/* Heading */}

        <div className="bg-[#1A1D23] rounded-md py-8 mb-6">

          <h1
            className="text-center text-white uppercase tracking-wider"
            style={{
              fontSize: "64px",
              fontWeight: "900",
              fontFamily: "Anton, sans-serif",
            }}
          >
            ABOUT
          </h1>

        </div>

        {/* Profile Section */}

<div className="bg-[#1A1D23] rounded-lg p-8">

  <div className="flex flex-col lg:flex-row gap-8">

    {/* Image */}

    <div className="lg:w-[32%]">

      <img
        src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=800"
        alt="profile"
        className="w-full h-[330px] object-cover rounded-md"
      />

    </div>

    {/* Right Text */}

    <div className="lg:w-[68%] flex flex-col justify-center">

      <p className="text-[14px] leading-7 text-gray-300 text-justify">

  I'm a Computer Science student at
  <span className="text-[#D8FF2A] font-medium">
    {" "}SRM Institute of Science and Technology
  </span>
  . My passion lies in building modern digital experiences that are clean,
  responsive and user-friendly. I enjoy transforming creative ideas into
  functional web applications using modern frontend technologies while
  continuously improving my UI/UX design skills.



  I specialize in
  <span className="text-[#D8FF2A] font-medium">
    {" "}React,
  </span>
  <span className="text-[#D8FF2A] font-medium">
    {" "}JavaScript,
  </span>
  <span className="text-[#D8FF2A] font-medium">
    {" "}Tailwind CSS,
  </span>
  <span className="text-[#D8FF2A] font-medium">
    {" "}Node.js
  </span>
  , and modern frontend development practices. My goal is to build
  responsive, scalable and visually appealing applications that deliver
  smooth user experiences across different devices.


  Over the past few months I have worked on several projects including
  portfolio websites, weather applications, landing pages, dashboards and
  full-stack web applications. Every project has helped me strengthen my
  problem-solving abilities while improving my understanding of reusable
  components, state management, routing and API integration.

 

  Beyond coding, I enjoy learning new technologies, exploring UI design,
  studying modern web trends and continuously improving my development
  workflow. I believe that great products are created by combining clean
  design, efficient code and thoughtful user experience.

  

  I'm currently expanding my knowledge in Full Stack Development,
  TypeScript and backend technologies while building real-world projects
  that challenge me to think creatively. My objective is to become a
  skilled Frontend Engineer capable of designing high-quality interfaces
  and scalable applications that provide meaningful value to users.

  I am always eager to collaborate with developers, designers and creative
  teams on exciting projects where I can contribute, learn new skills and
  continue growing as a software developer. Every project is an opportunity
  to improve, innovate and build something impactful.

</p>
      <button
  onClick={() => alert("Resume download will be available soon!")}
  className="mt-7 w-fit flex items-center gap-3 bg-[#D8FF2A] text-black px-5 py-3 rounded-md font-semibold hover:scale-105 duration-300"
>
  <FaDownload />
  Download Resume
</button>

    </div>

  </div>

</div>

{/* Skills & Social */}

<div className="flex flex-col lg:flex-row gap-6 mt-6">

  {/* Skills */}

  <div className="flex-1 bg-[#1A1D23] rounded-lg p-6">

    <h3 className="font-semibold text-lg mb-5">
      Skills
    </h3>

    <div className="flex items-center gap-6 text-4xl flex-wrap">

      <SiJavascript className="text-yellow-400" />

      <SiNodedotjs className="text-green-500" />

      <FaCss3Alt className="text-blue-500" />

      <SiTailwindcss className="text-cyan-400" />

      <SiReact className="text-cyan-300" />

      <SiFigma className="text-pink-500" />

      <SiVite className="text-violet-400" />

      <SiQt className="text-green-600" />

    </div>

  </div>

  {/* Social */}

  <div className="lg:w-[260px] bg-[#1A1D23] rounded-lg flex justify-center items-center p-6">

    <div className="flex gap-6 text-3xl text-[#D8FF2A]">

      <a href="#">
        <FaInstagram />
      </a>

      <a href="#">
        <FaYoutube />
      </a>

      <a href="#">
        <FaLinkedin />
      </a>

      <a href="#">
        <FaGithub />
      </a>

    </div>

  </div>

</div>

      </section>

      <Footer />

    </div>
  );
}

export default About;