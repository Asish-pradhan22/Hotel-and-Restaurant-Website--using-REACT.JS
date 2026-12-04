import {
  BedDouble,
  Wifi,
  Coffee,
  Snowflake,
  Monitor,
  CarFront,
} from "lucide-react";

import { Images } from "../assets/image";

// ROOM FACILITIES DATA
export const facilities = [
  { name: "Comfortable Beds", icon: BedDouble },
  { name: "Free Wi-Fi", icon: Wifi },
  { name: "Room Service", icon: Coffee },
  { name: "Air Conditioning", icon: Snowflake },
  { name: "Flat Screen TV", icon: Monitor },
  { name: "Free Parking", icon: CarFront },
];

// ROOM LIST DATA
export const rooms = [
  {
    name: "Standard Room",
    description: "A cozy room for a comfortable stay.",
    bed: "1 Bed",
    guests: "2 Guests",
    size: "200 sqft",
    price: "$50 / Night",
    image: Images.premium,
  },
  {
    name: "Deluxe Room",
    description: "More space, more comfort.",
    bed: "1 Bed",
    guests: "2 Guests",
    size: "250 sqft",
    price: "$70 / Night",
    image: Images.deluxe,
  },
  {
    name: "Premium Room",
    description: "Premium comfort with modern amenities.",
    bed: "1 Bed",
    guests: "2 Guests",
    size: "300 sqft",
    price: "$90 / Night",
    image: Images.premium,
  },
  {
    name: "Luxury Suite",
    description: "A luxurious experience for a special stay.",
    bed: "1 King Bed",
    guests: "3 Guests",
    size: "400 sqft",
    price: "$120 / Night",
    image: Images.luxury,
  },
  {
    name: "Family Room",
    description: "Perfect for families and groups.",
    bed: "2 Beds",
    guests: "4 Guests",
    size: "450 sqft",
    price: "$100 / Night",
    image: Images.deluxe,
  },
  {
    name: "Executive Room",
    description: "A premium choice for business travelers.",
    bed: "1 King Bed",
    guests: "2 Guests",
    size: "350 sqft",
    price: "$110 / Night",
    image: Images.luxury,
  },
];