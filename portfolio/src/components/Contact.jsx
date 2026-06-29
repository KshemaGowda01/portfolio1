import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#131313] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div
          className="
          bg-[#D8FF2A]
          rounded-[35px]
          p-10
          md:p-16
          flex
          flex-col
          lg:flex-row
          justify-between
          items-center
          gap-12
          "
        >

          {/* Left */}

          <div className="max-w-xl">

            <p className="uppercase tracking-[4px] text-sm text-[#131313] mb-3">
              Contact
            </p>

            <h2 className="text-[#131313] font-black text-5xl md:text-6xl">
              Get In Touch
            </h2>

            <p className="text-[#222] mt-6 leading-8 text-lg">
              Have a project in mind or just want to say hello?
              Feel free to reach out. I'm always open to discussing
              new ideas, collaborations, and opportunities.
            </p>
            
  <Link to="/contact">
            <button
              className="
              mt-10
              bg-[#131313]
              text-[#D8FF2A]
              px-8
              py-4
              rounded-full
              flex
              items-center
              gap-3
              hover:scale-105
              transition
              "
            >
              Contact Me
              <FaArrowRight />
            </button>
            </Link>

          </div>

          {/* Right */}

          <div className="space-y-8">

            <div className="flex items-center gap-4 text-[#131313]">

              <FaEnvelope className="text-3xl" />

              <div>

                <p className="font-semibold">
                  Email
                </p>

                <p>
                  hello@gmail.com
                </p>

              </div>

            </div>

            <div className="flex gap-6 text-4xl text-[#131313]">

              <a href="#">
                <FaGithub />
              </a>

              <a href="#">
                <FaLinkedin />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;