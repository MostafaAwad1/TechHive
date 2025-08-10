import DevImage from "../assets/img/svg/developer.svg?react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

const Hero = () => {
  const controls = useAnimation();
  const imgControls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.3 });

  useEffect(() => {
    if (inView) {
      controls.start({
        x: 0,
        opacity: 1,
        transition: { duration: 1, ease: "easeOut" },
      });
      imgControls.start({
        x: 0,
        opacity: 1,
        transition: { duration: 1, ease: "easeOut", delay: 0.3 },
      });
    } else {
      controls.start({
        x: -100,
        opacity: 0,
        transition: { duration: 0.5 },
      });
      imgControls.start({
        x: 100,
        opacity: 0,
        transition: { duration: 0.5 },
      });
    }
  }, [inView, controls, imgControls]);

  return (
    <section
      ref={ref}
      className="flex flex-col-reverse md:flex-row items-center justify-center  px-2 md:px-20 py-15 md:py-30"
    >
      {/* Left content */}
      <motion.div
        className="w-full md:w-1/2 text-center md:text-left"
        initial={{ x: -100, opacity: 0 }}
        animate={controls}
      >
        <div className="py-5">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2e186a] leading-tight">
            Code Faster<br />Collaborate Better<br />Deploy with Confidence.
          </h1>
        </div>
        <p className="text-[#18216d] text-base md:text-xl mb-6 font-[350]">
          From startups to enterprises, our platform helps teams build and scale software with speed, precision, and reliability.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row sm:space-x-5 space-y-4 sm:space-y-0 items-center justify-center md:justify-start">
          <a
            href="#Product"
            className="bg-[#2e186a] py-3 px-8 rounded-md text-white hover:bg-[#ff825c] transition duration-300 font-semibold shadow-md w-full sm:w-auto text-center"
          >
            Explore
          </a>
          <a
            href="#About"
            className="bg-white py-3 px-8 rounded-md text-[#2e186a] hover:bg-[#ff825c] hover:text-white transition duration-300 font-semibold border border-gray-200 shadow-lg w-full sm:w-auto text-center"
          >
            Learn more
          </a>
        </div>
      </motion.div>

      {/* Right image */}
      <motion.div
        className="w-full md:w-1/2 mb-10 md:mb-0 flex justify-center"
        initial={{ x: 100, opacity: 0 }}
        animate={imgControls}
      >
        <DevImage className="w-3/4 md:w-full max-w-[400px]" />
      </motion.div>
    </section>
  );
};

export default Hero;
