import {
  Send,
  MapPin,
  User,
  Mail,
  Phone,
  Tag,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export default function ContactFormMap() {
  return (
    <section className="w-full bg-[#fffefa]  !py-10 !px-[125px]">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Contact Form */}
        <div className="overflow-hidden rounded-2xl border border-[#eeeadd] bg-white shadow-md">

          {/* Header */}
          <div className="flex items-center gap-4 bg-gradient-to-r from-[#07502c] to-[#003d1c] !px-6 !py-4 text-white">
            <Send size={35} className="text-[#e5bd50]" />

            <div>
              <h2 className="text-2xl font-bold">
                Send Us a Message
              </h2>
              <p className="text-sm">
                Fill out the form below and we'll get back to you shortly.
              </p>
            </div>
          </div>

          {/* Form */}
          <form className="grid grid-cols-1 gap-4 !p-5 sm:grid-cols-2">

            {/* Name */}
            <div className="flex items-center gap-3 rounded-xl border border-gray-200 !px-4 !py-3">
              <User size={20} className="text-[#07502c]" />
              <input
                type="text"
                placeholder="Your Name *"
                className="w-full outline-none"
              />
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 rounded-xl border border-gray-200 !px-4 !py-3">
              <Mail size={20} className="text-[#07502c]" />
              <input
                type="email"
                placeholder="Your Email *"
                className="w-full outline-none"
              />
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3 rounded-xl border border-gray-200 !px-4 !py-3">
              <Phone size={20} className="text-[#07502c]" />
              <input
                type="tel"
                placeholder="Phone Number *"
                className="w-full outline-none"
              />
            </div>

            {/* Subject */}
            <div className="flex items-center gap-3 rounded-xl border border-gray-200 !px-4 !py-3">
              <Tag size={20} className="text-[#07502c]" />
              <input
                type="text"
                placeholder="Subject"
                className="w-full outline-none"
              />
            </div>

            {/* Message */}
            <div className="flex items-start gap-3 rounded-xl border border-gray-200 !px-4 !py-3 sm:col-span-2">
              <MessageCircle size={20} className="!mt-1 text-[#07502c]" />
              <textarea
                rows={2}
                placeholder="Your Message *"
                className="w-full resize-none outline-none"
              />
            </div>

            {/* Button */}
            <div className="sm:col-span-2">
              <button
                type="button"
                className="flex items-center gap-2 rounded-full bg-[#07502c]  !px-7 !py-3 font-semibold text-white shadow-md transition hover:scale-105 hover:bg-[#edc568] hover:text-[#063b27]"
              >
                <Send size={19} />
                Send Message
                <ArrowRight size={20} />
              </button>
            </div>

          </form>
        </div>

        {/* Map */}
        <div className="overflow-hidden rounded-2xl border border-[#eeeadd] bg-white shadow-md">

          {/* Map Header */}
          <div className="flex items-center gap-4 bg-gradient-to-r from-[#07502c] to-[#003d1c] !px-6 !py-6 text-white">
            <MapPin size={35} className="text-[#e5bd50]" />

            <h2 className="text-2xl font-bold">
              Find Us on Map
            </h2>
          </div>

          {/* Google Map */}
          <div className="h-[350px] w-full">
            <iframe
              title="The Valley Hotel Location"
              src="https://maps.google.com/maps?q=Kendrapara%2C%20Odisha%20754211&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
            />
          </div>

        </div>

      </div>
    </section>
  );
}