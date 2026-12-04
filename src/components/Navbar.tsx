import { CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import {Images} from "../assets/image";

const navLinks = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Rooms", link: "/rooms" },
  { name: "Restaurant", link: "/restaurant" },
  { name: "Gallery", link: "/gallery" },
  { name: "Contact", link: "/contact" },
];

export default function Navbar() {
  return (
    <nav className="flex h-[65px] w-full items-center justify-between bg-[#063b27] !px-[125px]">

      {/* Logo */}
      <div className="flex shrink-0 items-center gap-2">

        <img
          src={Images.logo}
          alt="The Valley Logo"
          className="h-[45px] w-[55px] object-contain"
        />

        <div className="flex flex-col leading-none">
          <h1 className="font-serif text-3xl font-semibold italic tracking-wider text-[#edc568]">
            The Valley
          </h1>

          <p className="mt-2 text-[10px] font-medium uppercase tracking-[5px] text-white">
            Hotel & Restaurant
          </p>
        </div>

      </div>

      {/* Navigation Links */}
      <ul className="flex items-center gap-7">

        {navLinks.map((item) => (
          <li key={item.name}>
            {item.link.startsWith("/") ? (
              <Link
                to={item.link}
                className="whitespace-nowrap text-[16px] font-semibold text-white transition duration-300 hover:text-[#edc568] hover:underline"
              >
                {item.name}
              </Link>
            ) : (
              <a
                href={item.link}
                className="whitespace-nowrap text-[16px] font-semibold text-white transition duration-300 hover:text-[#edc568] hover:underline"
              >
                {item.name}
              </a>
            )}
          </li>
        ))}

      </ul>
      
     {/* Book Now Button */}
<Link
  to="/booking"
  className="flex h-[40px] w-[120px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#edc568] text-sm font-bold text-[#063b27] transition hover:bg-white"
>
  <CalendarDays size={18} />
  <span>Book Now</span>
</Link>
     

    </nav>
  );
}