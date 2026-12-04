import { Routes, Route } from "react-router-dom";

import Layout1 from "../layout/Layout1";
import Layout2 from "../layout/Layout2";


import Hero from "../components/Hero";
import About from "../components/About";
import Rooms from "../components/Rooms";
import Restaurant from "../components/Restaurant";
import Gallery from "../components/Gallery";
import ContactUs from "../components/ContactUs";

import Hero1 from "../Aboutpages/Hero1";
import About1 from "../Aboutpages/About1";
import StoryMissionVision from "../Aboutpages/StoryMissionVision";
import HotelFacilities from "../Aboutpages/HotelFacilities";

import RoomsBanner from "../Roompages/RoomsBanner";
import RoomFacilities from "../Roompages/RoomFacilities";
import RoomList from "../Roompages/RoomList";

import RestaurantBanner from "../Restursntpages/RestaurantBanner";
import AboutRestaurant from "../Restursntpages/AboutRestaurant";
import MenuCategories from "../Restursntpages/MenuCategories";
import PopularDishes from "../Restursntpages/PopularDishes";
import TableReservation from "../Restursntpages/TableReservation";

import ContactBanner from "../Contactpages/Contactbanner";
import ContactInfo from "../Contactpages/ContactInfo";
import ContactFormMap from "../Contactpages/ContactFormMap";

import GalleryBanner from "../Gallarypages/Gallarybanner";
import Galleryimages from "../Gallarypages/Galleryimages";

import Booking from "../Bookingpages/Booking";

function Approute() {
  return (
    <Routes>

      <Route element={<Layout1 />}>

        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Rooms />
              <Restaurant />
              <Gallery />
              <ContactUs />
            </>
          }
        />

        <Route
          path="/about"
          element={
            <>
              <Hero1 />
              <About1 />
              <StoryMissionVision />
              <HotelFacilities />
            </>
          }
        />

        <Route
          path="/rooms"
          element={
            <>
              <RoomsBanner />
              <RoomFacilities />
              <RoomList />
            </>
          }
        />

        <Route
          path="/restaurant"
          element={
            <>
              <RestaurantBanner />
              <AboutRestaurant />
              <MenuCategories />
              <PopularDishes />
              <TableReservation />
            </>
          }
        />

        <Route
          path="/contact"
          element={
            <>
              <ContactBanner />
              <ContactInfo />
              <ContactFormMap />
            </>
          }
        />

        <Route
          path="/gallery"
          element={
            <>
              <GalleryBanner />
              <Galleryimages />
            </>
          }
        />

      </Route>


      <Route element={<Layout2 />}>
        <Route path="/booking" element={
          <>
            <Booking />
          </>
        }
        />
      </Route>

    </Routes>
  );
}

export default Approute;