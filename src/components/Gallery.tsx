

import { Images } from "../assets/image";

const galleryImages = [
  { image: Images.gallery2, name: "Hotel Exterior" },
  { image: Images.gallery3, name: "Hotel Room" },
  { image: Images.gallery4, name: "Restaurant" },
  { image: Images.gallery5, name: "Food" },
  { image: Images.gallery6, name: "Swimming Pool" },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="h-[230px] w-full bg-[#f0f4e5] !px-[125px] !pt-1"
    >
      {/* Gallery Heading */}
      <div className="!mb-1 flex items-center justify-center gap-3">
        <span className="h-[1px] w-[55px] bg-[#8b9e50]"></span>

        <h2 className="font-serif text-[28px] font-bold text-[#063b27]">
          Gallery
        </h2>

        <span className="h-[1px] w-[55px] bg-[#8b9e50]"></span>
      </div>

      {/* Gallery Images */}
      <div className="grid w-full grid-cols-5 gap-4">
        {galleryImages.map((item, index) => (
          <div
            key={index}
            className="h-[160px] w-full overflow-hidden rounded-md"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover transition duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}