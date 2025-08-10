import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

import GitHub from "../assets/img/svg/github.svg?react";
import LinkedIn from "../assets/img/svg/linkedin.svg?react";

const Footer = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start({
        y: 0,
        opacity: 1,
        transition: { duration: 1.5, ease: "easeOut" },
      });
    } else {
      controls.start({ y: 50, opacity: 0 });
    }
  }, [inView, controls]);

  return (
    <motion.footer
      ref={ref}
      initial={{ y: 50, opacity: 0 }}
      animate={controls}
      className="py-10 px-5 md:px-20 bg-gray-200 rounded-t-2xl text-center"
    >
      {/* Top section with logo and icons */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-5">
        <h1 className="font-bold text-2xl md:text-3xl text-[#18216d]">TechHive</h1>
        <div className="flex space-x-5">
          <a
            href="https://www.linkedin.com/in/mostafa-mahmoud-253b67220/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedIn className="bg-blue-200 w-8 h-8 rounded-lg hover:bg-sky-500 transition duration-300" />
          </a>
          <a
            href="https://github.com/MostafaAwad1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHub className="bg-gray-300 w-8 h-8 rounded-xl hover:bg-gray-100 transition duration-300" />
          </a>
        </div>
      </div>

      {/* Bottom section with copyright */}
      <div className="text-[#18216d] text-sm md:text-base font-medium space-y-1">
        <p>&copy; {new Date().getFullYear()} Mostafa Mahmoud. All rights reserved.</p>
        <p>
          Developed with <span className="text-red-500">❤</span>
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;
