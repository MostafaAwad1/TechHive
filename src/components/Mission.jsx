import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

import ProductImg from "../assets/img/svg/product-launch.svg?react";

const Mission = () => {
  const controlsText = useAnimation();
  const controlsImg = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.3 });

  useEffect(() => {
    if (inView) {
      controlsText.start({
        x: 0,
        opacity: 1,
        transition: { duration: 1, ease: "easeOut" },
      });
      controlsImg.start({
        x: 0,
        opacity: 1,
        transition: { duration: 1, ease: "easeOut", delay: 0.3 },
      });
    } else {
      controlsText.start({
        x: -100,
        opacity: 0,
        transition: { duration: 0.5 },
      });
      controlsImg.start({
        x: 100,
        opacity: 0,
        transition: { duration: 0.5 },
      });
    }
  }, [inView, controlsText, controlsImg]);

  return (
    <section
      id="mission"
      ref={ref}
      className="flex flex-col md:flex-row items-center justify-between px-5 md:px-20 py-16 md:py-32"
    >
      {/* Text Section */}
      <motion.div
        className="w-full md:w-1/2 text-center md:text-left"
        initial={{ x: -100, opacity: 0 }}
        animate={controlsText}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#18216d] leading-tight">
          Why We Do It?
        </h1>
        <p className="mt-5 text-base sm:text-lg md:text-xl text-[#18216d] font-[350] max-w-xl mx-auto md:mx-0 leading-relaxed">
          Our mission is to empower developers and organizations through technology. We strive to create tools that simplify complex processes, improve collaboration, and accelerate innovation. By putting user experience and performance at the forefront, we aim to build products that not only work efficiently but also inspire creativity and growth.
        </p>
      </motion.div>

      {/* Image Section */}
      <motion.div
        className="w-full md:w-1/2 flex justify-center mt-10 md:mt-0"
        initial={{ x: 100, opacity: 0 }}
        animate={controlsImg}
      >
        <ProductImg className="w-3/4 md:w-full max-w-[450px]" />
      </motion.div>
    </section>
  );
};

export default Mission;
