import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

const NewSection = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.3 });

  useEffect(() => {
    if (inView) {
      controls.start({
        x: 0,
        opacity: 1,
        transition: { duration: 1, ease: "easeOut" },
      });
    } else {
      controls.start({
        x: -100,
        opacity: 0,
        transition: { duration: 0.5 },
      });
    }
  }, [inView, controls]);

  return (
    <section
      ref={ref}
      className="px-5 md:px-20 py-16 md:py-32 text-center flex flex-col items-center"
    >
      <motion.div
        className="max-w-3xl"
        initial={{ x: -100, opacity: 0 }}
        animate={controls}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#18216d] mb-6 leading-tight">
          📈 Scalable Architecture
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-[#18216d] font-[350] mb-10 leading-relaxed">
          Whether you’re building a small app or a global platform, our infrastructure grows with you—no rebuilds, no bottlenecks.
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={controls}
        transition={{ delay: 0.3, duration: 1 }}
      >
        <a
          href="#Product"
          className="bg-[#2e186a] py-3 px-8 rounded-md text-white hover:bg-[#ff825c] transition duration-300 font-semibold shadow-xl text-md w-full sm:w-auto inline-block"
        >
          Get Started
        </a>
      </motion.div>
    </section>
  );
};

export default NewSection;
