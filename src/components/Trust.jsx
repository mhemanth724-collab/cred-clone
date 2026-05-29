import { motion } from "framer-motion";

function Trust() {
  return (
    <section className="min-h-screen bg-black px-6 md:px-20 py-24 flex flex-col md:flex-row items-center justify-center gap-20">

      {/* Left Content */}

      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="flex-1"
      >

        <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white">
          members-only <br />
          experience.
        </h1>

        <p className="text-zinc-400 text-lg leading-8 mt-8 max-w-xl">
          CRED is built for trusted individuals who value rewards,
          premium experiences and seamless financial management.
        </p>

        <button className="mt-10 bg-white text-black px-8 py-4 rounded-full font-bold hover:-translate-y-2 hover:scale-105 duration-300 shadow-[6px_6px_0px_#9333ea]">
          Explore Benefits
        </button>

      </motion.div>

      {/* Right Card */}

      <motion.div
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="flex-1 flex justify-center"
      >

        <div className="w-full max-w-[450px] rounded-[40px] bg-white/10 backdrop-blur-md border border-white/10 p-10 shadow-2xl">

          {/* Block 1 */}

          <div className="mb-12">

            <h1 className="text-4xl font-bold text-white">
              TRUST.
            </h1>

            <p className="text-zinc-400 mt-4 leading-7">
              bank-grade encryption and secure payment protection.
            </p>

          </div>

          {/* Block 2 */}

          <div className="mb-12">

            <h1 className="text-4xl font-bold text-white">
              REWARDS.
            </h1>

            <p className="text-zinc-400 mt-4 leading-7">
              cashback, coins and premium lifestyle experiences.
            </p>

          </div>

          {/* Block 3 */}

          <div>

            <h1 className="text-4xl font-bold text-white">
              SECURITY.
            </h1>

            <p className="text-zinc-400 mt-4 leading-7">
              advanced fraud detection with seamless experience.
            </p>

          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default Trust;