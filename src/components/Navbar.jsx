// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { HiMenu, HiX } from "react-icons/hi";

// const centerMenu = [
//   { name: "Features", dropdown: true },
//   { name: "Pricing", dropdown: false },
//   { name: "Integrations", dropdown: true },
// ];

// const rightMenu = { name: "KB-Article", dropdown: false };

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <header className="bg-[#f7f0eb] shadow-sm w-full">
//       <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
//         {/* Left: Logo */}
//         <div className="flex-shrink-0 flex items-center space-x-2">
//           <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white text-lg font-bold">
//             WA
//           </div>
//           <span className="font-bold text-xl">WA Client</span>
//         </div>

//         {/* Center Menu - Desktop only */}
//         <nav className="hidden md:flex flex-1 justify-center space-x-10">
//           {centerMenu.map((item) => (
//             <div
//               key={item.name}
//               className="text-black font-semibold hover:text-green-600 cursor-pointer flex items-center gap-1"
//             >
//               {item.name}
//               {item.dropdown && <span>▾</span>}
//             </div>
//           ))}
//         </nav>

//         {/* Right Menu - Desktop only */}
//         <div className="hidden md:flex items-center">
//           <div className="text-black font-semibold hover:text-green-600 cursor-pointer">
//             {rightMenu.name}
//           </div>
//         </div>

//         {/* Hamburger for Mobile */}
//         <div className="md:hidden">
//           <button onClick={() => setIsOpen(!isOpen)}>
//             {isOpen ? <HiX size={26} /> : <HiMenu size={26} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.nav
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             className="md:hidden bg-[#f7f0eb] px-4 pb-4"
//           >
//             <ul className="flex flex-col space-y-4 font-semibold text-black">
//               {[...centerMenu, rightMenu].map((item) => (
//                 <li key={item.name}>
//                   {item.name} {item.dropdown && "▾"}
//                 </li>
//               ))}
//             </ul>
//           </motion.nav>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { NavLink } from "react-router-dom";
import Logo from "../assets/logowaa.png";
const centerMenu = [
  { name: "Features", path: "/features" },
  { name: "Pricing", path: "/pricing" },
  // { name: "Integrations", path: "/integrations" },
];

const rightMenu = { name: "KB-Article", path: "/" };

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#f7f0eb] shadow-sm w-full">
      <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex-shrink-0 flex items-center space-x-2">
          {/* <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white text-lg font-bold">
            WA
          </div>
          <span className="font-bold text-xl">WA Client</span> */}
          <NavLink to={"/"}>
            <img
              src={Logo}
              alt="WA Client"
              className="h-12 w-auto transform scale-300 origin-left"
            />
          </NavLink>
        </div>

        {/* Center Menu - Desktop */}
        <nav className="hidden md:flex flex-1 justify-center space-x-10">
          {centerMenu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `font-semibold flex items-center gap-1 ${
                  isActive
                    ? "text-green-600"
                    : "text-black hover:text-green-600"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Menu - Desktop */}
        <div className="hidden md:flex items-center">
          <NavLink
            to={rightMenu.path}
            className={({ isActive }) =>
              `font-semibold ${
                isActive ? "text-green-600" : "text-black hover:text-green-600"
              }`
            }
          >
            {rightMenu.name}
          </NavLink>
        </div>

        {/* Hamburger - Mobile */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-[#f7f0eb] px-4 pb-4"
          >
            <ul className="flex flex-col space-y-4 font-semibold text-black">
              {[...centerMenu, rightMenu].map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    onClick={() => setIsOpen(false)} // close menu on click
                    className={({ isActive }) =>
                      isActive
                        ? "text-green-600 flex items-center gap-1"
                        : "hover:text-green-600 flex items-center gap-1"
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
