import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { galleryItems } from "../data/gallery";

function Gallery() {
  return (
    <div className="bg-[#131313] min-h-screen text-white">

      <Navbar />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-20">

        <h1 className="text-center text-5xl font-black mb-12">
          Gallery
        </h1>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">

  {galleryItems.map((item) => (
    <div
      key={item.id}
      className="
        break-inside-avoid
        overflow-hidden
        rounded-md
        border-2
        border-[#1B1F27]
        bg-black
        group
      "
    >
      <img
        src={item.image}
        alt=""
        className="
          w-full
          transition-all
          duration-500
          group-hover:scale-105
        "
      />
    </div>
  ))}

</div>


      </section>

      <Footer />

    </div>
  );
}

export default Gallery;