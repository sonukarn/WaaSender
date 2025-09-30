// src/components/Hero.jsx

import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaChartLine,
  FaTrophy,
  FaGlobe,
  FaComments,
  FaRocket,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative bg-[#f4f0eb] overflow-hidden py-24 px-4 md:px-8">
      {/* Floating React Icons */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-70">
        <motion.div
          className="absolute top-10 left-5 text-green-600"
          animate={{ y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 6 }}
        >
          <FaTrophy size={48} />
        </motion.div>
        <motion.div
          className="absolute top-20 right-12 text-green-600"
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 5 }}
        >
          <FaRocket size={56} />
        </motion.div>
        <motion.div
          className="absolute top-1/3 left-2 text-green-600"
          animate={{ x: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          <FaGlobe size={48} />
        </motion.div>
        <motion.div
          className="absolute bottom-10 right-6 text-green-600"
          animate={{ y: [0, 25, 0] }}
          transition={{ repeat: Infinity, duration: 6 }}
        >
          <FaChartLine size={52} />
        </motion.div>
        <motion.div
          className="absolute bottom-20 left-10 text-green-600"
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 7 }}
        >
          <FaComments size={56} />
        </motion.div>
        <motion.div
          className="absolute top-1/2 right-4 text-green-600"
          animate={{ x: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 5 }}
        >
          <FaWhatsapp size={60} />
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight tracking-tight">
          <span className="block">Take your business</span>
          <span className="block">
            to the next level with{" "}
            <span className="text-green-700">WhatsApp Business</span>
          </span>
        </h1>

        <p className="mt-8 text-xl md:text-2xl text-gray-700 font-semibold max-w-3xl mx-auto">
          Building stronger customer relationships with secure WhatsApp Business
          tools.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex justify-center gap-5 flex-wrap">
          <button className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-lg text-lg font-bold transition">
            Start free 3-day trial
          </button>
          <button className="border border-gray-500 hover:border-black px-8 py-4 rounded-lg text-lg font-bold transition">
            Learn more
          </button>
        </div>

        <p className="mt-5 text-md text-gray-500 font-medium">
          No credit card required.
        </p>
      </div>
    </section>
  );
}
