import { motion } from "framer-motion";

function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-[9999] flex items-center justify-center"
    >

      <motion.h1
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        transition={{
          duration: 1,
        }}
        className="text-6xl md:text-8xl font-bold text-white tracking-[10px]"
      >
        CRED
      </motion.h1>

    </motion.div>
  );
}

export default Loader;