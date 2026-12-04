import { Images } from "../assets/image";

interface Dish {
  name: string;
  image: string;
}

const dishes: Dish[] = [
  {
    name: "Pizza",
    image: Images.pizza,
  },
  {
    name: "Pasta",
    image: Images.pasta,
  },
  {
    name: "Biryani",
    image: Images.biryani,
  },
  {
    name: "Burger",
    image: Images.burger,
  },
];

export default function Restaurant()  {
  return (
    <section className="h-[215px] w-full overflow-hidden border-y-2 border-[#e5ecd8] bg-white !px-[125px]">

      <div className="flex h-full w-full items-center gap-7">

        {/* Restaurant Image */}
        <div className="  shrink-0 rounded-xl bg-white !p-2 shadow-md">
          <img
            src={Images.restaurantImage}
            alt="The Valley Room"
            className="h-[175px] w-[340px] rounded-lg object-cover tansition duration-300 hover:scale-105"
          />
        </div>


        {/* Restaurant Details */}
        <div className="w-[300px] shrink-0">

          <div className="flex items-center gap-1">
            <span className="h-[2px] w-5 bg-[#a6b77a]"></span>

            <span className="text-[17px] font-bold text-[#063b27]">
              About
            </span>

            <span className="h-[2px] w-5 bg-[#a6b77a]"></span>
          </div>

          <h2 className="font-serif text-[28px] font-bold leading-6 text-[#063b27]">
            Our Restaurant
          </h2>

          <p className="!mt-1 text-[14px] leading-[17px] text-gray-800">
            Enjoy a variety of delicious dishes
            from our special menu.
          </p>

          <button className="!mt-2 flex h-[30px] w-[110px] items-center justify-center gap-2 rounded-full bg-[#063b27] px-4 text-[13px] font-bold text-white transition hover:bg-[#176b45]">
            View Menu
            <span className="text-[20px]">→</span>
          </button>

        </div>

        {/* Vertical Divider */}
        <div className="h-[90px] w-[1px] shrink-0 bg-[#d9c994]"></div>

        {/* Popular Dishes */}
        <div className="min-w-0 flex-1">

          <h2 className="!mb-1 text-center font-serif text-[23px] font-bold text-[#063b27]">
            Popular Dishes
          </h2>

          <div className="flex items-center justify-around gap-4">

            {dishes.map((dish) => (
              <div
                key={dish.name}
                className="flex flex-col items-center"
              >
                <div className="h-[100px] w-[100px] overflow-hidden rounded-full">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="h-full w-full rounded-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>

                <p className="!mt-1 text-[15px] font-semibold text-gray-800">
                  {dish.name}
                </p>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};

