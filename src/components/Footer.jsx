// // src/components/Footer.jsx
// import React from "react";
// import Logo from "../assets/waa sender.png";
// import { NavLink } from "react-router-dom";
// export default function Footer() {
//   return (
//     <footer className="bg-gray-50 py-12 mt-16">
//       <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between gap-6">
//         <div>
//           <div className="flex items-center gap-2">

//             <NavLink to={"/"}>
//               <img src={Logo} alt="WA Client" className="w-auto h-20" />
//             </NavLink>
//           </div>
//           <p className="text-sm text-gray-500 mt-2">
//             Building stronger customer relationships with WhatsApp
//           </p>
//         </div>
//         <div className="grid grid-cols-2 gap-6 text-sm">
//           <div>
//             <div className="font-medium">Product</div>
//             <a href="#features">Features</a>
//             <br />
//             <a href="#pricing">Pricing</a>
//             <br />
//             <a href="#integrations">Integrations</a>
//           </div>
//           <div>
//             <div className="font-medium">Company</div>
//             <a href="#">About</a>
//             <br />
//             <a href="#">Blog</a>
//             <br />
//             <a href="#contact">Contact</a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

import React from "react";
import Logo from "../assets/logowaa.png";
import { NavLink } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo + Tagline */}
          <div>
            <NavLink to={"/"}>
              <img
                src={Logo}
                alt="WA Client"
                className="w-auto h-20 bg-white p-2 rounded shadow"
              />
            </NavLink>
            <p className="text-sm leading-6">
              Building stronger customer relationships with WhatsApp Business
              tools.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <NavLink to="/features" className="hover:text-green-400">
                  Features
                </NavLink>
              </li>
              <li>
                <NavLink to="/pricing" className="hover:text-green-400">
                  Pricing
                </NavLink>
              </li>
              <li>
                <NavLink to="/integrations" className="hover:text-green-400">
                  Integrations
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <NavLink to="/about" className="hover:text-green-400">
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/blog" className="hover:text-green-400">
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="hover:text-green-400">
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-800 hover:bg-green-500 transition"
              >
                <FaFacebookF size={16} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-800 hover:bg-green-500 transition"
              >
                <FaTwitter size={16} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-800 hover:bg-green-500 transition"
              >
                <FaLinkedinIn size={16} />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-800 hover:bg-green-500 transition"
              >
                <FaWhatsapp size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider + Bottom Text */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between text-sm">
          <p>© {new Date().getFullYear()} WA Client. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <NavLink to="/privacy" className="hover:text-green-400">
              Privacy Policy
            </NavLink>
            <NavLink to="/terms" className="hover:text-green-400">
              Terms of Service
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
