import { motion } from "framer-motion";

function PhoneMockup() {
  return (
    <section className="min-h-screen bg-black flex items-center justify-center px-6 md:px-20 py-24 overflow-hidden">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

        {/* Left Content */}

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            manage your <br />
            money smarter.
          </h1>

          <p className="text-zinc-400 text-lg leading-8 mt-8 max-w-xl">
            pay bills, track rewards and experience premium
            fintech features with modern UI interactions.
          </p>

          <button className="mt-10 bg-white text-black px-8 py-4 rounded-full font-bold hover:-translate-y-2 hover:scale-105 duration-300 shadow-[6px_6px_0px_#9333ea]">
            Explore App
          </button>

        </motion.div>

        {/* Phone Mockup */}

        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="flex justify-center"
        >

          <div className="w-[320px] h-[650px] rounded-[50px] bg-zinc-900 border-[8px] border-zinc-700 shadow-[0px_0px_80px_#9333ea] overflow-hidden relative">

            {/* Top Bar */}

            <div className="w-40 h-6 bg-black rounded-full absolute top-4 left-1/2 -translate-x-1/2"></div>

            {/* Screen Content */}

            <div className="p-8 mt-16">

              {/* Balance */}

              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-6">

                <p className="text-zinc-400">
                  total balance
                </p>

                <h1 className="text-4xl font-bold text-white mt-3">
                  ₹2,45,000
                </h1>

              </div>

              {/* Rewards */}

              <div className="mt-8 bg-purple-600 rounded-3xl p-6">

                <p className="text-white/70">
                  rewards earned
                </p>

                <h1 className="text-4xl font-bold text-white mt-3">
                  12,450
                </h1>

              </div>

              {/* Transactions */}

              <div className="mt-8 space-y-4">

                <div className="bg-zinc-800 rounded-2xl p-4 flex justify-between">

                  <p className="text-white">
                    Netflix
                  </p>

                  <p className="text-zinc-400">
                    -₹799
                  </p>

                </div>

                <div className="bg-zinc-800 rounded-2xl p-4 flex justify-between">

                  <p className="text-white">
                    Amazon
                  </p>

                  <p className="text-zinc-400">
                    -₹1,299
                  </p>

                </div>

                <div className="bg-zinc-800 rounded-2xl p-4 flex justify-between">

                  <p className="text-white">
                    Swiggy
                  </p>

                  <p className="text-zinc-400">
                    -₹450
                  </p>

                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default PhoneMockup;