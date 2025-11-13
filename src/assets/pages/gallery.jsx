import img1 from "../assetsphoto/profile.jpg";
import img2 from "../assetsphoto/profile1.jpg";
import img3 from "../assetsphoto/hair1.jpg";
import img4 from "../assetsphoto/makeup1.jpg";
import img5 from "../assetsphoto/style1.jpg";
import img6 from "../assetsphoto/newimage.jpg";

function Gallery() {
  const images = [img1, img2, img3, img4, img5, img6];

  return (
    <section className="py-10 px-6 text-center bg-white min-h-screen">
      <h2 className="text-4xl font-bold mb-8 text-gray-800">Gallery</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {images.map((img, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
          >
            <img
              src={img}
              alt={`Gallery ${index + 1}`}
              className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
