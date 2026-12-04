
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export default function ContactUs(){

  return (
    <section className="w-full min-h-[280px] bg-white !px-[125px] box-border max-[600px]:!px-5">

      <div className="flex items-center gap-5 max-[600px]:flex-col max-[600px]:items-stretch">

        {/* Left Section */}
        <div className="w-[40%] pr-6 max-[600px]:w-full max-[600px]:border-b max-[600px]:pb-4 ">

          <h2 className="text-[30px] font-bold text-[#164d35]">
            Contact Us
            <p className="text-[16px] text-gray-800 !mb-3">
            We'd love to hear from you!
          </p>
          </h2>

          

          {/* Phone */}
          <div className="leading-[40px]">
          <div className="flex items-center gap-3 text-[15px] text-gray-800">
            <Phone size={19} className="text-green-700" />
            <span>+91 98765 43210</span>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 mb-3 text-[15px] text-gray-800">
            <Mail size={19} className="text-green-700" />
            <span>info@thevalley.com</span>
          </div>

          {/* Address */}
          <div className="flex items-center gap-3  text-[15px] text-gray-800">
            <MapPin size={19} className="text-green-700" />
            <span>The Valley, Kendrapara, Odisha</span>
          </div>

        </div>
        </div>

        {/* Right Contact Form */}
        <div className=" flex-1 !pt-5 max-[600px]:w-full">

          <form onSubmit={(e) => e.preventDefault()} className="w-full">

            {/* Name & Email */}
            <div className="flex gap-3 !mb-3 max-[600px]:flex-col">

              {/* Name */}
              <div className="w-1/2 flex flex-col gap-1 max-[600px]:w-full">
                <label className="text-[15px] font-semibold text-gray-700">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full h-[35px] !px-3 border border-gray-300 rounded-lg outline-none text-[14px] focus:border-green-700"
                />
              </div>

              {/* Email */}
              <div className="w-1/2 flex flex-col gap-1 max-[600px]:w-full">
                <label className="text-[15px] font-semibold text-gray-700">
                  Your Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full h-[35px] !px-3 border border-gray-300 rounded-lg outline-none text-[14px] focus:border-green-700"
                />
              </div>

            </div>

            {/* Message */}
            <div className="flex flex-col gap-1">

              <label className="text-[15px] font-semibold text-gray-700">
                Your Message
              </label>

              <textarea
                placeholder="Write your message..."
                rows={3}
                required
                className="w-full h-[80px] !px-3 !py-2 border border-gray-300 rounded-lg outline-none resize-none text-[14px] focus:border-green-700"
              />

            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="flex  h-[40px] w-[140px] !ml-auto justify-center items-center gap-2  !mt-3  bg-[#064b30] hover:bg-green-700 text-white text-[15px] rounded-full cursor-pointer transition"
            >
              Send Message
              <ArrowRight size={14} />
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

