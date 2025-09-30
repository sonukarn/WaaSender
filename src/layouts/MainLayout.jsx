// // src/layouts/MainLayout.jsx
// import React from "react";
// import { Outlet } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

// export default function MainLayout() {
//   return (
//     <div className="min-h-screen flex flex-col bg-white text-gray-900">
//       <Navbar />
//       <main className="flex-1">
//         <Outlet />
//       </main>
//       <Footer />
//     </div>
//   );
// }

// src/layouts/MainLayout.jsx
// import React from "react";
// import { Outlet, useLocation } from "react-router-dom";
// import { AnimatePresence } from "framer-motion";
// import { FaWhatsapp } from "react-icons/fa";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import MotionWrapper from "../components/MotionWrapper";

// export default function MainLayout() {
//   const location = useLocation();

//   return (
//     <div className="min-h-screen flex flex-col bg-white text-gray-900">
//       <Navbar />

//       {/* Animate only the page content (Outlet) so header/footer remain static */}
//       <div className="flex-1">
//         <AnimatePresence mode="wait" initial={false}>
//           {/* key is important: use location.pathname so AnimatePresence detects route changes */}
//           <MotionWrapper key={location.pathname} className="min-h-[60vh]">
//             <Outlet />
//           </MotionWrapper>
//         </AnimatePresence>
//       </div>

//       <Footer />
//       {/* Floating WhatsApp button */}
//       <a
//         href="https://wa.me/919999999999" // replace with your WhatsApp number
//         target="_blank"
//         rel="noopener noreferrer"
//         className="fixed bottom-6 right-6 z-[9999] bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all"
//       >
//         <FaWhatsapp size={28} />
//       </a>
//     </div>
//   );
// }

import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MotionWrapper from "../components/MotionWrapper";

export default function MainLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />

      {/* Animate only the page content (Outlet) so header/footer remain static */}
      <div className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          {/* key is important: use location.pathname so AnimatePresence detects route changes */}
          <MotionWrapper key={location.pathname} className="min-h-[60vh]">
            <Outlet />
          </MotionWrapper>
        </AnimatePresence>
      </div>

      <Footer />

      {/* Floating WhatsApp button with pre-filled message */}
      <a
        href="https://wa.me/9667987233?text=Dear%20Support%20Team,%20I%20am%20reaching%20out%20to%20request%20for%20prompt%20assistance."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[9999] bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all"
      >
        <FaWhatsapp size={28} />
      </a>
    </div>
  );
}
