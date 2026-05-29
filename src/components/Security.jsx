import { motion } from "framer-motion";
import { FaShieldAlt, FaLock, FaFingerprint } from "react-icons/fa";

function Security() {
  return (
    <section className="min-h-screen bg-black px-6 md:px-20 py-24">

      {/* Heading */}

      <motion.h1
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-5xl md:text-7xl font-bold text-center text-white mb-20"
      >
        security <br />
        first.
      </motion.h1>

      {/* Main Grid */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Card 1 */}

        <motion.div
          whileHover={{
            scale: 1.05,
            y: -10,
          }}
          className="bg-zinc-900 border border-zinc-700 rounded-3xl p-10 shadow-[8px_8px_0px_#9333ea] duration-300"
        >

          <FaShieldAlt className="text-6xl text-white" />

          <h1 className="text-3xl font-bold text-white mt-8">
            encrypted data
          </h1>

          <p className="text-zinc-400 mt-5 leading-7">
            all your transactions and personal data are protected with
            bank-grade encryption.
          </p>

        </motion.div>

        {/* Card 2 */}

        <motion.div
          whileHover={{
            scale: 1.05,
            y: -10,
          }}
          className="bg-zinc-900 border border-zinc-700 rounded-3xl p-10 shadow-[8px_8px_0px_#3b82f6] duration-300"
        >

          <FaLock className="text-6xl text-white" />

          <h1 className="text-3xl font-bold text-white mt-8">
            secure payments
          </h1>

          <p className="text-zinc-400 mt-5 leading-7">
            advanced payment protection systems ensure safe and seamless
            transactions.
          </p>

        </motion.div>

        {/* Card 3 */}

        <motion.div
          whileHover={{
            scale: 1.05,
            y: -10,
          }}
          className="bg-zinc-900 border border-zinc-700 rounded-3xl p-10 shadow-[8px_8px_0px_#22c55e] duration-300"
        >

          <FaFingerprint className="text-6xl text-white" />

          <h1 className="text-3xl font-bold text-white mt-8">
            fraud protection
          </h1>

          <p className="text-zinc-400 mt-5 leading-7">
            intelligent fraud detection systems monitor every transaction
            in real-time.
          </p>

        </motion.div>

      </div>

    </section>
  );
}

export default Security;