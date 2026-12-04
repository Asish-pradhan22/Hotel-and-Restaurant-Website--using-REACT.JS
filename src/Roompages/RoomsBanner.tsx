import { Images } from "../assets/image";

export default function RoomsBanner() {
  return (
    <section className="relative h-[345px] w-full overflow-hidden">

      <img
        src={Images.aboutRoom}
        alt="Luxury Hotel Room"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#063b27] via-[#063b27]/60 to-transparent" />

      <div className="relative z-10 flex h-full items-center !px-[125px]">
        <div>
          <p className="mb-2 text-[35px] font-bold text-[#edc568]">
            Our Rooms
          </p>

          <h1 className="font-serif text-[49px] font-bold text-white">
            Comfortable Stay
            <br />
            at <span className="text-[#edc568]">The Valley</span>
          </h1>

          <p className="mt-2 text-[19px] text-white">
            Experience luxury and comfort with our well-designed rooms.
          </p>
        </div>
      </div>

    </section>
  );
}