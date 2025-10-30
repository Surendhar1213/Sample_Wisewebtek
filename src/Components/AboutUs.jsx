import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function About() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80",
    // "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1521790361822-5b184e51b6b1?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
    
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-black text-white px-6 md:px-20 overflow-hidden relative">
      {/* left image this part */}
      <div className="relative w-full md:w-1/2 h-[400px] md:h-[550px] overflow-hidden rounded-3xl">
        {images.map((img, index) => (
          <motion.img
            key={index}
            src={img}
            alt={`Slide ${index}`}
            className="absolute top-0 left-0 w-full h-full object-cover rounded-3xl"
            initial={{ opacity: 0 }}
            animate={{
              opacity: index === currentIndex ? 1 : 0,
              scale: index === currentIndex ? 1.05 : 1,
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        ))}

        {/* navigation dots this part */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {images.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all ${
                i === currentIndex ? "bg-cyan-400 scale-125" : "bg-gray-500"
              }`}
            ></div>
          ))}
        </div>
      </div>

     {/* Right side content */}
      <motion.div
        className="md:w-1/2 mt-10 md:mt-0 md:ml-12 space-y-6"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-cyan-400">
          About WiseWebTek
        </h2>

        <h3 className="text-2xl font-semibold text-cyan-300">
          Partnering for Progress 🚀
        </h3>

        <p className="text-gray-300 leading-relaxed">
          At <span className="text-cyan-400 font-medium">WiseWebTek</span>, we
          craft modern, high-performing websites and digital experiences that
          help businesses grow. Our creative team blends design, technology, and
          marketing to make your brand shine online.
        </p>

        <p className="text-gray-300 leading-relaxed">
          From <span className="text-cyan-400">web design</span> to{" "}
          <span className="text-cyan-400">digital marketing</span> and{" "}
          <span className="text-cyan-400">SEO</span>, we empower your business
          to achieve more — with innovation, creativity, and measurable impact.
        </p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-cyan-500 rounded-full font-semibold hover:bg-cyan-400 transition"
        >
          Learn More
        </motion.button>
      </motion.div>
    </div>
  );
}
