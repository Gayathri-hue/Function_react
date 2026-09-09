import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import FirstCard from "./FirstCard";
import Counting from "./Counting";
import Location from "./Location";

function Page() {
  useEffect(() => {
    AOS.init({
      duration: 1100,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      mirror: false,
    });

    // Important: calculate positions after everything renders
    const timer = setTimeout(() => {
      AOS.refreshHard();
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="page">
      {/* =========================
          FIRST CARD
      ========================= */}
      <FirstCard />

      {/* =========================
          COUNTING
          AOS SEPARATE
      ========================= */}
      <div
        data-aos="fade-up"
        data-aos-duration="1100"
        data-aos-delay="100"
        data-aos-offset="80"
      >
        <Counting />
      </div>

      {/* =========================
          LOCATION
          AOS SEPARATE
      ========================= */}
      <div
        data-aos="fade-up"
        data-aos-duration="1100"
        data-aos-delay="150"
        data-aos-offset="80"
      >
        <Location />
      </div>
    </div>
  );
}

export default Page;
