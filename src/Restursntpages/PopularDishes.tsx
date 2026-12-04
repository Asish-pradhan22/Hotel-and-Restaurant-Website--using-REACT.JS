import { Images } from "../assets/image";

const dishes = [
  {
    name: "Paneer Butter Masala",
    price: "₹250",
    image: Images.paneer,
  },
  {
    name: "Chicken Biryani",
    price: "₹320",
    image: Images.restaurantBiryani,
  },
  {
    name: "Veg Fried Rice",
    price: "₹220",
    image: Images.friedRice,
  },
  {
    name: "Pizza",
    price: "₹350",
    image: Images.restaurantPizza,
  },
  {
    name: "Chocolate Ice Cream",
    price: "₹150",
    image: Images.iceCream,
  },
];


export default function PopularDishes() {
  return (
    <section className="w-full bg-[#fffefa] !px-[125px] !py-3">

      {/* Heading */}
      <div className="!mb-2 flex items-center justify-center gap-5">
        <span className="h-[1px] w-[75px] bg-[#8b9e50]"></span>

        <h2 className="whitespace-nowrap font-serif text-[25px] font-bold text-[#063b27]">
          Popular Dishes
        </h2>

        <span className="h-[1px] w-[75px] bg-[#8b9e50]"></span>
      </div>

      {/* Dish Cards */}
      <div className="grid w-full grid-cols-5 gap-4">

        {dishes.map((dish) => (
          <div
            key={dish.name}
            className="group relative h-[150px] w-full overflow-hidden rounded-lg shadow-md"
          >
            {/* Food Image */}
            <img
              src={dish.image}
              alt={dish.name}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />

            {/* Bottom Dark Gradient */}
            <div className="absolute inset-x-0 bottom-0 flex h-[42px] items-center justify-between bg-gradient-to-t from-black/90 to-black/40 !px-3">

              {/* Dish Name */}
              <h3 className="whitespace-nowrap text-[15px] font-semibold text-white">
                {dish.name}
              </h3>

              {/* Price */}
              <span className="flex h-[27px] min-w-[60px] items-center justify-center rounded-full bg-[#08752b] !px-3 text-[13px] font-bold text-white">
                {dish.price}
              </span>

            </div>
          </div>
        ))}

      </div>

    </section>
  );
}