import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

import Waving from "../assets/img/svg/waving.svg?react";

const Product = () => {
  const controlsImg = useAnimation();
  const controlsText = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: false });

  useEffect(() => {
    if (inView) {
      controlsImg.start({
        x: 0,
        opacity: 1,
        transition: { duration: 1, ease: "easeOut" },
      });
      controlsText.start({
        x: 0,
        opacity: 1,
        transition: { duration: 1, ease: "easeOut", delay: 0.3 },
      });
    } else {
      controlsImg.start({ x: -100, opacity: 0, transition: { duration: 0.5 } });
      controlsText.start({ x: 100, opacity: 0, transition: { duration: 0.5 } });
    }
  }, [inView, controlsImg, controlsText]);

  return (
    <section
      id="Product"
      ref={ref}
      className="flex flex-col-reverse md:flex-row items-center justify-between px-5 md:px-20 py-16 md:py-32"
    >
      {/* Text Section */}
      <motion.div
        className="w-full md:w-1/2 mt-10 md:mt-0"
        initial={{ x: 100, opacity: 0 }}
        animate={controlsText}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#18216d] mb-6">
          What We Build!
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-[#18216d] font-[350] leading-relaxed">
          Our flagship product is a powerful, easy-to-use platform designed to streamline software development workflows. It includes tools for version control, code collaboration, automated testing, and continuous deployment—all in one unified interface. Whether you're an individual developer or part of a large team, our product boosts productivity and ensures your code is always production-ready.
        </p>
      </motion.div>

      {/* Image Section */}
      <motion.div
        className="w-full md:w-1/2 flex justify-center"
        initial={{ x: -100, opacity: 0 }}
        animate={controlsImg}
      >
        <Waving className="w-3/4 md:w-full max-w-[450px]" />
      </motion.div>
    </section>
  );
};

export default Product;
