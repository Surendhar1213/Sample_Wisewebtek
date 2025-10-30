import { motion } from "framer-motion";

export default function ContactUs() {
  return (
    <div className="bg-black text-white min-h-screen py-16 px-6 md:px-16">
    {/* title */}
      <motion.h2
        className="text-4xl font-bold text-center mb-12 text-cyan-400"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Contact Us
      </motion.h2>

      {/* grid using */}
      <div className="grid md:grid-cols-2 gap-10 items-start">
      {/* Office Info */}
        <motion.div
          className="space-y-10"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <h3 className="text-2xl font-semibold text-cyan-400 mb-3">
              Corporate Office
            </h3>
            <p className="text-gray-300 leading-relaxed">
              No:20/9, 4th Floor, Janaki Complex, Sardar Patel Rd, Nethaji Colony, Kasturba Nagar, Adyar, Chennai, Tamil Nadu - 600020
            </p>
            <div className="mt-4 space-y-2">
              <p>📧 contact@wisewebtek.com</p>
              <p>📞 +91 9080248247</p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-cyan-400 mb-3">
              Dubai Office
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE
            </p>
            <div className="mt-4 space-y-2">
              <p>📧 contact@wisewebtek.com</p>
              <p>📞 +91 9080248247</p>
            </div>
          </div>
        </motion.div>

        {/* Right - Contact Form */}
        <motion.form
          className="bg-gray-900 p-8 rounded-2xl shadow-lg space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
            Drop Us a Message
          </h3>

          <div className="space-y-4">
            <input
            required
              type="text"
              placeholder="Full Name"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <input
            required
              type="tel"
              placeholder="Phone"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <input
            required
              type="email"
              placeholder="Email Address"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <textarea
            required
              rows="4"
              placeholder="Message"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
            ></textarea>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-cyan-500 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-cyan-400 transition"
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
}
