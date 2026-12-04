import { Images } from "../assets/image";

const categories = [
  { name: "Breakfast", image: Images.breakfast },
  { name: "Lunch", image: Images.lunch },
  { name: "Dinner", image: Images.dinner },
  { name: "Indian Food", image: Images.indian },
  { name: "Chinese Food", image: Images.chinese },
  { name: "Desserts", image: Images.desserts },
];


export default function MenuCategories() {
  return (
    <section className="w-full bg-[#fffefa] !px-[125px] !py-3">

      {/* Heading */}
      <div className="!mb-2 flex items-center justify-center gap-6">
        <span className="h-[1px] w-[80px] bg-[#8b9e50]"></span>

        <h2 className="whitespace-nowrap font-serif text-[25px] font-bold text-[#063b27]">
          Our Menu Categories
        </h2>

        <span className="h-[1px] w-[80px] bg-[#8b9e50]"></span>
      </div>

      {/* Category Cards */}
      <div className="grid w-full grid-cols-6 gap-3">

        {categories.map((category) => (
          <div
            key={category.name}
            className="h-[155px] w-full overflow-hidden rounded-xl border border-[#eee9dc] bg-white !p-[5px] shadow-[0_2px_8px_rgba(0,0,0,0.10)] "
          >

            {/* Food Image */}
            <div className="h-[115px] w-full overflow-hidden rounded-lg">
              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover transition duration-300 hover:scale-105"
              />
            </div>

            {/* Category Name */}
            <p className="!mt-1 whitespace-nowrap text-center text-[15px] font-bold text-[#063b27]">
              {category.name}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}