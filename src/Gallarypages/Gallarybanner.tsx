import { Images } from "../assets/image";

export default function GalleryBanner() {
  return (
    <section className="relative h-[350px] w-full overflow-hidden">

      {/* Background Image */}
      <img
       src={Images.galleryBg}
        alt="Gallery Background"
        className="absolute inset-0 h-full w-full object-cover object-center  "
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 bg-gradient-to-r from-transparent via-[#063b27]/60 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <h1 className="text-[60px] font-bold md:text-[70px]">
          Our <span className="text-[#e5bd50]">Gallery</span>
        </h1>

        <p className="!mt-2 text-sm md:text-[30px]">
          Take a look at the beautiful moments and luxurious spaces
        </p>
        <p className="text-sm md:text-[30px]">
          At The Valley Hotel & Restaurant.
        </p>
      </div>

    </section>
  );
}