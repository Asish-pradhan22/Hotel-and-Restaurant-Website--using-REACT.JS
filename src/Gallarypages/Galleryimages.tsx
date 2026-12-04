import { useState } from "react";
import { categories, photos } from "../Gallarypages/galleryData";


export default function Galleryimages() {
  const [activeCategory, setActiveCategory] = useState("All Photos");

  const filteredPhotos =
    activeCategory === "All Photos"
      ? photos
      : photos.filter((item) => item.category === activeCategory);

  return (
    <section className="w-full bg-[#fffefa] !px-[125px] !py-8 !lg:px-9">

      {/* Filter Buttons */}
      <div className="!mb-6 flex justify-center">
        <div className="flex flex-wrap justify-center gap-2 rounded-full bg-[#f8e9cc] !p-2">

          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => setActiveCategory(item.name)}
                className={`flex items-center gap-3 rounded-full !px-6 !py-3 font-semibold transition ${
                  activeCategory === item.name
                    ? "bg-[#07502c] text-white shadow-md"
                    : "text-[#17452d] hover:bg-[#e8d8b9]"
                }`}
              >
                <Icon size={22} />
                {item.name}
              </button>
            );
          })}

        </div>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {filteredPhotos.map((item, index) => (
          <div
            key={index}
            className="group h-[230px] overflow-hidden rounded-xl shadow-md"
          >
            <img
              src={item.image}
              alt={item.category}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            />
          </div>
        ))}

      </div>

    </section>
  );
}