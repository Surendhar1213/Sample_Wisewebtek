import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";

export default function Home() {
  const [textIndex, setTextIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);

  const texts = ["Web Design", "Digital Marketing"];
  const images = [
    "https://images.unsplash.com/photo-1506765515384-028b60a970df",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7",
    "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
  ];

  useEffect(() => {
    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % texts.length);
    }, 2500);

    const imgInterval = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % images.length);
    }, 4500);

    return () => {
      clearInterval(textInterval);
      clearInterval(imgInterval);
    };
  }, []);

  const services = [
    {
      title: "Web Design",
      desc: "Beautiful and functional websites designed to impress and convert visitors into customers.",
    },
    {
      title: "Digital Marketing",
      desc: "Boost your online visibility and attract potential customers with SEO, social, and content marketing.",
    },
    {
      title: "Search Engine Optimization",
      desc: "Improve your website ranking and drive organic traffic with expert SEO strategies.",
    },
    {
      title: "Social Media Marketing",
      desc: "Engage audiences and grow your brand through powerful social media campaigns.",
    },
  ];

  return (
    <div className="relative flex flex-col justify-center items-center min-h-screen bg-black text-white overflow-hidden">

      {/* Background image slider this part work */}
      <motion.div
        key={imageIndex}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${images[imageIndex]})`,
          filter: "brightness(0.3)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
      />

     {/* Background Image blur */}
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-cyan-500/20 blur-3xl rotate-45"
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      ></motion.div>
      <motion.div
        className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-purple-500/20 blur-3xl -rotate-45"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      ></motion.div>

      {/* HEADING */}
      <motion.h1
        className="text-5xl md:text-7xl font-bold mb-6 text-center z-10"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Welcome to{" "}
        <span className="text-cyan-400 inline-block">WiseWebTek</span>
      </motion.h1>
{/* text spin */}
      <motion.div
        key={textIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.8 }}
        className="text-2xl md:text-3xl font-semibold text-gray-300 z-10"
      >
        We specialize in{" "}
        <span className="text-cyan-400">{texts[textIndex]}</span>
      </motion.div>

    {/* Description */}
      <motion.p
        className="mt-6 text-gray-300 max-w-2xl text-center leading-relaxed z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Elevate your brand with innovative designs, digital excellence, and
        powerful online strategies crafted to make you stand out.
      </motion.p>

   {/* btn */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="mt-10 flex items-center gap-3 px-8 py-3 bg-cyan-500 text-white rounded-full font-semibold hover:bg-cyan-400 transition z-10"
      >
        Get Started <FaArrowRight />
      </motion.button>

    {/* Four service section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20 z-10 px-6 md:px-20 w-full max-w-6xl">
        {services.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.3 }}
            className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-cyan-400/30 hover:border-cyan-400 shadow-lg hover:shadow-cyan-500/20 transition-all"
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-2">
              Service 0{i + 1}
            </h3>
            <h4 className="text-xl font-semibold mb-2">{s.title}</h4>
            <p className="text-gray-300">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
