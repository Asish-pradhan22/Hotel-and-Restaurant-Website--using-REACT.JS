
import {Images} from "../assets/image";

export default function About1() {
  return (
    <section className="w-full bg-gradient-to-r from-white via-white to-green-950  !py-5 !px-[125px]">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_1.1fr_0.85fr] lg:gap-10">

        {/* Left Hotel Image */}
        <div className="h-[210px] w-full overflow-hidden rounded-2xl shadow-md">
          <img
            src={Images.valley}
            alt="The Valley Hotel"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Center Content */}
        <div className="flex flex-col justify-center">

          <div className="mb-1 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#063b27]" />

            <h3 className="font-serif text-[25px] font-bold text-[#063b27]">
              Welcome to
            </h3>

            <span className="h-[1px] w-10 bg-[#063b27]" />
          </div>

          <h1 className="font-serif text-4xl font-bold text-[#063b27]">
            The <span className="text-[#659b28]">Valley</span> 🌿
          </h1>

          <p className="mt-3 text-[14px] leading-[21px] text-gray-800">
            The Valley Hotel & Restaurant is a perfect blend of comfort,
            luxury and great food. Nestled in a peaceful location, we
            offer a relaxing stay with modern amenities and a delightful
            dining experience.
          </p>

          <p className="mt-2 text-[14px] leading-[21px] text-gray-800">
            Whether you are here for leisure, business or a special
            occasion, The Valley is your home away from home.
          </p>

          <button className="!mt-3 flex h-[32px] w-[135px] items-center justify-center gap-2 rounded-full bg-[#063b27] text-sm font-semibold text-white transition hover:bg-[#edc568] hover:text-[#063b27]">
            Learn More
            <span>→</span>
          </button>

        </div>

        {/* Right Banner */}
        <div className="h-[210px] w-full overflow-hidden">
          <img
            src={Images.right}
            alt="Stay Relaxed Feel at Home"
            className="h-full w-full object-cover rounded-2xl"
          />
        </div>

      </div>
    </section>
  );
}