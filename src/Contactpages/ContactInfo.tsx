import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    line1: "+91 98765 43210",
    line2: "Mon - Sun: 8 AM - 10 PM",
  },
  {
    icon: Mail,
    title: "Email Us",
    line1: "info@thevalley.com",
    line2: "We reply within 24 hrs",
  },
  {
    icon: MapPin,
    title: "Our Location",
    line1: "The Valley, Kendrapara,",
    line2: "Odisha - 754211",
  },
  {
    icon: Clock,
    title: "Opening Hours",
    line1: "Daily: 8 AM – 11 PM",
    line2: "",
  },
];

export default function ContactInfo() {
  return (
    <section className="w-full bg-[#fffefa]  !py-3 !px-[125px] bg-green-950">

      <div className="grid w-full grid-cols-1 items-center rounded-2xl border border-[#eeeadd] bg-[#faf9f3] shadow-md sm:grid-cols-2 xl:grid-cols-4">

        {contactDetails.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="relative flex min-h-[95px] items-center justify-center gap-5  !py-4"
            >
              {/* Icon */}
              <div className="flex h-[65px] w-[65px] shrink-0 items-center justify-center rounded-full bg-[#07502c] shadow-lg">
                <Icon size={32} strokeWidth={2.5} className="text-white" />
              </div>

              {/* Text */}
              <div className="min-w-0">
                <h3 className="text-[18px] font-bold text-[#063b27]">
                  {item.title}
                </h3>

                <p className="whitespace-nowrap text-[15px] font-medium text-gray-800">
                  {item.line1}
                </p>

                {item.line2 && (
                  <p className="whitespace-nowrap text-[13px] text-gray-700">
                    {item.line2}
                  </p>
                )}
              </div>

              {/* Separator */}
              {index !== contactDetails.length - 1 && (
                <div className="absolute right-0 top-1/2 hidden h-[55px] -translate-y-1/2 w-[1px] bg-[#d9a83e] xl:block" />
              )}
            </div>
          );
        })}

      </div>
    </section>
  );
}