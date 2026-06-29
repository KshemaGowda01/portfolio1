function Footer() {
  return (
    <footer className="bg-[#1A1D23] px-6 py-16">
      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Left */}

          <div>

            <h1
              className="
              text-white
              font-black
              text-[140px]
              leading-none
              tracking-tighter
              "
            >
              RK
            </h1>

            <p className="text-gray-500 mt-4">
              Portfolio v2.3 © 2026 Rahul
            </p>

          </div>

          {/* Right */}

          <div className="text-right">

            <h2 className="font-black leading-none">

              <span className="text-gray-500 text-6xl">
                Designing the
              </span>

              <br />

              <span className="text-[#D8FF2A] text-7xl">
                extraordinary
              </span>

              <br />

              <span className="text-gray-500 text-6xl">
                one
              </span>

              <span className="text-[#D8FF2A] text-7xl">
                {" "}pixel
              </span>

              <span className="text-gray-500 text-6xl">
                {" "}at a time.
              </span>

            </h2>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;