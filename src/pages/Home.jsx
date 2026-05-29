import { motion } from "framer-motion";

import videoBg from "../assets/bg-video.mp4";

function Hero() {
  return (
    <section className="h-screen flex items-center justify-center relative overflow-hidden bg-black">

      {/* Background Video */}

      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-cover opacity-20"
      >

        <source src={videoBg} type="video/mp4" />

      </video>

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/60"></div>

      {/* Purple Glow */}

      <motion.div
        animate={{
          x: [0, 80, -80, 0],
          y: [0, -50, 50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute w-[500px] h-[500px] bg-purple-500 rounded-full blur-[140px] opacity-20"
      ></motion.div>

      {/* Content */}

      <div className="z-10 text-center px-6">

        {/* Heading */}

        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-8xl font-bold leading-tight bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent"
        >
          rewards for the <br />
          ones who pay.
        </motion.h1>

        {/* Paragraph */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-zinc-400 mt-6 text-lg md:text-xl"
        >
          join the exclusive club of premium users
        </motion.p>

        {/* Button */}

        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-8 bg-white text-black px-8 py-4 rounded-full font-bold hover:-translate-y-2 hover:scale-105 duration-300 shadow-[6px_6px_0px_#9333ea]"
        >
          Download CRED
        </motion.button>

      </div>

    </section>
  );
}

export default Hero;