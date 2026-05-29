import { motion } from "framer-motion";

function Features() {
  return (
    <section className="min-h-screen bg-black px-6 md:px-20 py-24">

      <motion.h1
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-5xl md:text-7xl font-bold text-center text-white mb-20"
      >
        feel the power <br />
        of CRED.
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

        {[
          "Rewards",
          "Credit Score",
          "UPI Payments",
          "Cashback",
          "CRED Coins",
          "Bill Payments",
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.05,
              y: -10,
            }}
            className="bg-zinc-900 border border-zinc-700 rounded-3xl p-10 shadow-[8px_8px_0px_#ffffff] duration-300"
          >

            <h1 className="text-3xl font-bold text-white">
              {item}
            </h1>

            <p className="text-zinc-400 mt-5 leading-7">
              premium fintech experience with modern UI.
            </p>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Features;