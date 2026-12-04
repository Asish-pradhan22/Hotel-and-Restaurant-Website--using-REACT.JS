import {
  Image,
  BedDouble,
  Utensils,
  Building2,
  Users,
} from "lucide-react";

import { Images } from "../assets/image";

export const categories = [
  { name: "All Photos", icon: Image },
  { name: "Rooms", icon: BedDouble },
  { name: "Restaurant", icon: Utensils },
  { name: "Hotel View", icon: Building2 },
  { name: "Events", icon: Users },
];

export const photos = [
  { image: Images.hotel, category: "Hotel View" },
  { image: Images.room, category: "Rooms" },
  { image: Images.restaurantImage, category: "Restaurant" },
  { image: Images.pool, category: "Hotel View" },
  { image: Images.lobby, category: "Events" },
  { image: Images.event, category: "Hotel View" },
];