import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <div className="bg-[#131313] min-h-screen text-white">

      <Navbar />

      <section cid="contact" lassName="max-w-6xl mx-auto px-6 pt-32 pb-20">

        {/* Title */}
        <div className="bg-[#111827] rounded-lg py-6 mb-8">
          <h1 className="text-center text-5xl font-black tracking-wide">
            CONTACT
          </h1>
        </div>

        {/* Contact Card */}
        <div className="bg-[#D8FF2A] rounded-lg p-8 md:p-14">

          <div className="grid lg:grid-cols-2 gap-16">

            {/* Left */}
            <div>
              <h2 className="text-black text-6xl font-black mb-4">
                Get in Touch
              </h2>

              <p className="text-black leading-7 max-w-sm">
                If you are interested in my work or want to provide
                feedback about this website, I am open to exchanging
                ideas and discussing new opportunities.
              </p>
            </div>

            {/* Right */}
            <form className="space-y-4">

              <div>
                <label className="text-black font-semibold">
                  Name
                </label>

                <input
                  type="text"
                  className="
                    w-full
                    mt-2
                    p-3
                    rounded-md
                    bg-white
                    outline-none
                    text-black
                  "
                />
              </div>

              <div>
                <label className="text-black font-semibold">
                  Email
                </label>

                <input
                  type="email"
                  className="
                    w-full
                    mt-2
                    p-3
                    rounded-md
                    bg-white
                    outline-none
                    text-black
                  "
                />
              </div>

              <div>
                <label className="text-black font-semibold">
                  Message
                </label>

                <textarea
                  rows="6"
                  className="
                    w-full
                    mt-2
                    p-3
                    rounded-md
                    bg-white
                    outline-none
                    text-black
                  "
                />
              </div>

              <button
                className="
                  w-full
                  bg-[#131313]
                  text-[#D8FF2A]
                  py-3
                  rounded-md
                  font-semibold
                  hover:scale-[1.02]
                  transition
                "
              >
                Send
              </button>

            </form>

          </div>

        </div>


      </section>

      <Footer />

    </div>
  );
}

export default Contact;