// // src/components/MotionWrapper.jsx
// import React from "react";
// import { motion } from "framer-motion";

// const variants = {
//   initial: { opacity: 0, y: 8 },
//   animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
//   exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
// };

// export default function MotionWrapper({ children, className = "" }) {
//   return (
//     <motion.div
//       className={className}
//       initial="initial"
//       animate="animate"
//       exit="exit"
//       variants={variants}
//     >
//       {children}
//     </motion.div>
//   );
// }

// src/components/MotionWrapper.jsx
import React from "react";
import { motion } from "framer-motion";

const variants = {
  initial: { opacity: 0, y: 8, scale: 0.995 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.36, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.995,
    transition: { duration: 0.24, ease: "easeIn" },
  },
};

export default function MotionWrapper({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
