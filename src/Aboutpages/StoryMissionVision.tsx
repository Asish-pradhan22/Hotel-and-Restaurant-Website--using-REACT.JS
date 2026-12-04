import { BookOpen, Target, Eye } from "lucide-react";

const items = [
  {
    title: "Our Story",
    description:
      "Started with a dream to create a place where hospitality meets happiness.",
    icon: BookOpen,
  },
  {
    title: "Our Mission",
    description:
      "To provide exceptional service, delicious food and a memorable experience for our guests.",
    icon: Target,
  },
  {
    title: "Our Vision",
    description:
      "To be the most loved hotel & restaurant, known for quality, comfort and care.",
    icon: Eye,
  },
];

export default function StoryMissionVision() {
  return (
    <section className="w-full bg-[#fbfcf8] !px-[125px] !py-5">
      <div className="grid w-full grid-cols-3 items-center gap-8">

        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="relative">

              {/* Card */}
              <div className="flex h-[105px] w-full items-center gap-8 rounded-2xl bg-white !px-8 shadow-[0_3px_15px_rgba(0,0,0,0.10)]">

                {/* Icon Circle */}
                <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full bg-[#063b27]">
                  <Icon
                    size={38}
                    strokeWidth={2}
                    className="text-white"
                  />
                </div>

                {/* Text Content */}
                <div className="min-w-0">
                  <h2 className="font-serif text-[21px] font-bold text-[#063b27]">
                    {item.title}
                  </h2>

                  <p className="!mt-1 text-[14px] leading-[21px] text-gray-800">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Vertical Separator */}
              {index !== 2 && (
                <div className="absolute -right-4 top-1/2 h-[80px] w-[2px] -translate-y-1/2 bg-[#edc568]"></div>
              )}

            </div>
          );
        })}

      </div>
    </section>
  );
}