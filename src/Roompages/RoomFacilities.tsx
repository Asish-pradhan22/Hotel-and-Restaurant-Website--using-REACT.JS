
import { facilities  } from "../Roompages/roomData";
export default function RoomFacilities() {
  return (
    <section className="w-full bg-white !px-[125px] !py-3">
      <div className="grid h-[76px] w-full grid-cols-6 items-center rounded-2xl bg-[#f7f1e5] px-4">

        {facilities.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className={`flex h-[40px] items-center justify-center gap-4 ${
                index !== 5 ? "border-r border-[#edc568]" : ""
              }`}
            >
              <Icon
                size={38}
                strokeWidth={2.5}
                className="shrink-0 text-[#063b27]"
              />

              <p className="whitespace-nowrap text-[16px] font-medium text-[#10251b]">
                {item.name}
              </p>
            </div>
          );
        })}

      </div>
    </section>
  );
}