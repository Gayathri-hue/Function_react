// import React, { useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// import FirstCard from "./FirstCard";
// import Counting from "./Counting";
// import Location from "./Location";

// function Demo1() {
//   useEffect(() => {
//     AOS.init({
//       duration: 1000, // animation speed
//       once: true, // animate only once when scrolled into view
//       easing: "ease-in-out",
//       offset: 80,
//     });

//     // in case content loads late (images etc.), refresh AOS
//     AOS.refresh();
//   }, []);

//   return (
//     <div className="demo1-page">
//       {/* FirstCard already contains ScratchCard + Counting + Location internally,
//           so wrap only the pieces you want animated separately */}

//       <div data-aos="fade-right">
//         <FirstCard />
//       </div>

//       <div data-aos="fade-left">
//         <Counting />
//       </div>

//       <div data-aos="fade-right">
//         <Location />
//       </div>
//     </div>
//   );
// }

// export default Demo1;
