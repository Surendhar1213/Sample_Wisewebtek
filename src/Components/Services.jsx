import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";


const services = [
  {
    title: "Web Design & Development",
    desc: "We build fast, responsive, and user-friendly websites using modern web technologies like React, Tailwind, and Node.js.",
    img: "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Digital Marketing",
    desc: "Enhance your online visibility through SEO, content marketing, and paid advertising that truly converts.",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Graphic Design",
    desc: "Our design team crafts visually stunning logos, posters, and digital assets that bring your brand’s identity to life.",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
  },

  {
    title: "E-Commerce Solutions",
    desc: "Launch and scale your online store with secure payment integrations and seamless user experience.",
    img: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function Services() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.2 });

  useEffect(() => {
    if (inView) controls.start("show");
  }, [controls, inView]);

  return (
    <div className="bg-black text-white min-h-screen py-20 px-6 md:px-20">
      <motion.h2
        className="text-4xl font-bold text-center mb-14 text-cyan-400"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Our Services
      </motion.h2>

      <div className="space-y-20">
        {services.map((item, i) => (
          <motion.div
            key={i}
            ref={ref}
            variants={fadeInUp}
            initial="hidden"
            animate={controls}
            className={`flex flex-col md:flex-row ${
              i % 2 === 0 ? "" : "md:flex-row-reverse"
            } items-center gap-10 md:gap-20`}
          >
           {/* Image Part */}
            <motion.div
              className="w-full md:w-1/2 overflow-hidden rounded-2xl shadow-lg"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-[300px] md:h-[400px] object-cover hover:opacity-90 transition"
              />
            </motion.div>

           {/* Content part */}
            <motion.div
              className="w-full md:w-1/2 space-y-4"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-3xl font-semibold text-cyan-400">
                {item.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">{item.desc}</p>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="mt-4 px-6 py-2 bg-cyan-500 rounded-lg text-white font-semibold hover:bg-cyan-400 transition"
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
