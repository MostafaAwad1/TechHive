import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

import Notes from "../assets/img/svg/notes.svg?react";
import Graph from "../assets/img/svg/graphs.svg?react";

const About = () => {
  const controlsText = useAnimation();
  const controlsGraph = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.3 });

  useEffect(() => {
    if (inView) {
      controlsText.start({
        x: 0,
        opacity: 1,
        transition: { duration: 1, ease: "easeOut" },
      });
      controlsGraph.start({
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
      controlsGraph.start({
        x: 100,
        opacity: 0,
        transition: { duration: 0.5 },
      });
    }
  }, [inView, controlsText, controlsGraph]);

  return (
    <section
      id="About"
      ref={ref}
      className="flex flex-col-reverse md:flex-row items-center justify-between px-5 md:px-20 py-16 md:py-32"
    >
      {/* Image */}
      <motion.div
        className="w-full md:w-1/2 flex justify-center mt-10 md:mt-0"
        initial={{ x: 100, opacity: 0 }}
        animate={controlsGraph}
      >
        <Graph className="w-3/4 md:w-full max-w-[450px]" />
      </motion.div>

      {/* Text */}
      <motion.div
        className="w-full md:w-1/2"
        initial={{ x: -100, opacity: 0 }}
        animate={controlsText}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#18216d] leading-tight mb-6 text-left">
          Who We Are?
        </h1>

        <p className="text-base text-left sm:text-lg md:text-xl text-[#18216d] font-[350] leading-relaxed mb-10">
          We are a team of passionate developers, designers, and technology enthusiasts committed to building smart, scalable, and reliable software solutions. Since our inception, we’ve focused on delivering high-quality digital products that solve real-world problems and bring value to businesses of all sizes.
        </p>

        {/* Info Blocks */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Block 1 */}
          <div className="text-left">
            <Notes className="mb-2" />
            <h6 className="text-lg font-semibold text-[#18216d]">Why TechHive?</h6>
            <p className="text-[#18216d] mt-2 font-[350] leading-relaxed">
              Our team brings years of hands-on experience in software development, system architecture, and product design. We’ve successfully delivered solutions across industries—ensuring reliability.
            </p>
          </div>

          {/* Block 2 */}
          <div className="text-left">
            <Notes className="mb-2" />
            <h6 className="text-lg font-semibold text-[#18216d]">Why Partner with Us?</h6>
            <p className="text-[#18216d] mt-2 font-[350] leading-relaxed">
              We don’t follow trends — we create them. Our team is constantly exploring new technologies, frameworks, and methods to deliver solutions that are not only modern but ahead of their time.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
