
import {FaLeaf, FaFacebookF, FaInstagram, FaYoutube,} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative h-[100px]  !pt-4 w-full overflow-hidden bg-gradient-to-r from-[#063d25] via-[#00452d] to-[#063d25] text-white !px-[125px] py-2 box-border max-[850px]:px-8 max-[600px]:px-5">

      {/* Left Decorative Leaves */}
      <FaLeaf
        className="absolute -left-3 top-0 text-[#6b9d22] rotate-[-25deg] opacity-80"
        size={45}
      />

      <FaLeaf
        className="absolute left-9 top-1 text-[#a5c52c] rotate-[20deg]"
        size={38}
      />

      {/* Right Decorative Leaves */}
      <FaLeaf
        className="absolute -right-3 top-0 text-[#6b9d22] rotate-[25deg] opacity-80"
        size={45}
      />

      <FaLeaf
        className="absolute right-9 top-1 text-[#a5c52c] rotate-[-20deg]"
        size={38}
      />

      {/* Main Footer */}
      <div className="relative z-10 flex items-center justify-between gap-5 max-[700px]:flex-col max-[700px]:gap-4">

        {/* Logo Section */}
        <div className="flex items-center gap-2 shrink-0">

          <FaLeaf
            size={30}
            className="text-[#a5c52c]"
          />

          <div>
            <h2 className="text-[28px] font-bold leading-5 font-serif">
              The Valley
            </h2>

            <p className="text-[14px] tracking-wide">
              Hotel & Restaurant
            </p>
          </div>

        </div>

        {/* Navigation */}
        <nav className="flex items-center justify-center gap-5 text-[15px] font-medium max-[700px]:flex-wrap max-[700px]:gap-4">

          <a href="#" className="hover:text-[#b6d64b] transition">
            Home
          </a>

          <a href="#" className="hover:text-[#b6d64b] transition">
            About
          </a>

          <a href="#" className="hover:text-[#b6d64b] transition">
            Rooms
          </a>

          <a href="#" className="hover:text-[#b6d64b] transition">
            Restaurant
          </a>

          <a href="#" className="hover:text-[#b6d64b] transition">
            Gallery
          </a>

          <a href="#" className="hover:text-[#b6d64b] transition">
            Contact
          </a>

        </nav>

        {/* Social Media */}
        <div className="flex items-center gap-3 shrink-0">

          <span className="text-[15px] font-semibold">
            Follow Us:
          </span>

          {/* Facebook */}
          <a
            href="#"
            aria-label="Facebook"
            className="w-[27px] h-[27px] bg-white text-[#06452d] rounded-full flex items-center justify-center hover:bg-[#b6d64b] transition"
          >
            <FaFacebookF size={16} />
          </a>

          {/* Instagram */}
          <a
            href="#"
            aria-label="Instagram"
            className="w-[27px] h-[27px] bg-white text-[#06452d] rounded-full flex items-center justify-center hover:bg-[#b6d64b] transition"
          >
            <FaInstagram size={16} />
          </a>

          {/* YouTube */}
          <a
            href="#"
            aria-label="YouTube"
            className="w-[27px] h-[27px] bg-white text-[#06452d] rounded-full flex items-center justify-center hover:bg-[#b6d64b] transition"
          >
            <FaYoutube size={16} />
          </a>

        </div>

      </div>

      {/* Divider and Copyright */}
      <div className="relative z-10 flex items-center gap-3 !mt-2">

        <div className="flex-1 h-px bg-white/40"></div>

        <p className="text-[14px] whitespace-nowrap text-white">
          © 2026 The Valley. All Rights Reserved.
        </p>

        <div className="flex-1 h-px bg-white/40"></div>

      </div>

    </footer>
  );
}