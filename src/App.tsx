"use client"

import { motion } from "framer-motion"
import { FaTelegramPlane } from "react-icons/fa"

export default function ComingSoonPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-blue-50 px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-5xl w-full text-center space-y-10 sm:space-y-12"
      >
        
        <div className="flex justify-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <img
              src="logo.png"
              alt="Syllabi Logo"
              width={400}
              height={220}
              className="w-56 md:w-72 lg:w-80 h-auto mx-auto drop-shadow-md"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="inline-flex items-center justify-center"
        >
          <span className="px-5 sm:px-6 py-2 text-sm sm:text-base md:text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-lg shadow-blue-500/30">
            🚀 Launching Soon
          </span>
        </motion.div>


        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-4 px-2"
        >
          <h1 className="text-5xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-800 leading-tight tracking-tight">
            Your Study Companion
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
            Learn anywhere, anytime.
          </p>
        </motion.div>

       
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="pt-4"
        >
          <a
            href="https://t.me/your_telegram_channel"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-white font-medium text-sm sm:text-base
                       bg-[#0b0b57] hover:bg-[#151572] transition-all duration-300
                       shadow-md hover:shadow-blue-300/50"
          >
            <FaTelegramPlane className="text-lg sm:text-xl group-hover:translate-x-1 transition-transform duration-300" />
            Join our Telegram community
          </a>
          <p className="text-gray-500 text-sm sm:text-base mt-3 text-center">
            Get early access to updates
          </p>
        </motion.div>
      </motion.div>
    </main>
  )
}
