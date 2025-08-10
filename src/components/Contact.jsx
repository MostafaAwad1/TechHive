import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

import ConForm from "./Form";

const Contact = () => {
  const controlsText = useAnimation();
  const controlsForm = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: false });

  useEffect(() => {
    if (inView) {
      controlsText.start({
        x: 0,
        opacity: 1,
        transition: { duration: 1, ease: "easeOut" },
      });
      controlsForm.start({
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
      controlsForm.start({
        x: 100,
        opacity: 0,
        transition: { duration: 0.5 },
      });
    }
  }, [inView, controlsText, controlsForm]);

  return (
    <section
      id="contact"
      ref={ref}
      className="flex flex-col md:flex-row items-center justify-between gap-10 px-5 md:px-20 py-16 md:py-32"
    >
      {/* Text Section */}
      <motion.div
        className="w-full md:w-1/2"
        initial={{ x: -100, opacity: 0 }}
        animate={controlsText}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#18216d] mb-6">
          Get in Touch
        </h1>
        <p className="text-base sm:text-lg md:text-xl font-[350] text-[#18216d] leading-relaxed">
          The following form demonstrates form validation in action. Our contact
          form reduces re-rendering and boosts performance using controlled validation.
        </p>
      </motion.div>

      {/* Form Section */}
      <motion.div
        className="w-full md:w-1/2"
        initial={{ x: 100, opacity: 0 }}
        animate={controlsForm}
      >
        <ConForm />
      </motion.div>
    </section>
  );
};

export default Contact;
