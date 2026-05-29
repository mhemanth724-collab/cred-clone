// import { motion } from "framer-motion";

// function Stats() {
//   return (
//     <section className="bg-black py-24 px-6 md:px-20">

//       {/* Heading */}

//       <motion.h1
//         initial={{ opacity: 0, y: 100 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         viewport={{ once: true }}
//         className="text-5xl md:text-7xl font-bold text-center text-white mb-20"
//       >
//         trusted by <br />
//         millions.
//       </motion.h1>

//       {/* Stats Grid */}

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

//         {/* Card 1 */}

//         <motion.div
//           whileHover={{
//             scale: 1.05,
//             y: -10,
//           }}
//           className="bg-zinc-900 border border-zinc-700 rounded-3xl p-12 text-center shadow-[8px_8px_0px_#9333ea] duration-300"
//         >

//           <h1 className="text-6xl font-bold text-white">
//             10M+
//           </h1>

//           <p className="text-zinc-400 mt-5 text-lg">
//             active members
//           </p>

//         </motion.div>

//         {/* Card 2 */}

//         <motion.div
//           whileHover={{
//             scale: 1.05,
//             y: -10,
//           }}
//           className="bg-zinc-900 border border-zinc-700 rounded-3xl p-12 text-center shadow-[8px_8px_0px_#3b82f6] duration-300"
//         >

//           <h1 className="text-6xl font-bold text-white">
//             4.8★
//           </h1>

//           <p className="text-zinc-400 mt-5 text-lg">
//             app store rating
//           </p>

//         </motion.div>

//         {/* Card 3 */}

//         <motion.div
//           whileHover={{
//             scale: 1.05,
//             y: -10,
//           }}
//           className="bg-zinc-900 border border-zinc-700 rounded-3xl p-12 text-center shadow-[8px_8px_0px_#22c55e] duration-300"
//         >

//           <h1 className="text-6xl font-bold text-white">
//             ₹500Cr+
//           </h1>

//           <p className="text-zinc-400 mt-5 text-lg">
//             rewards distributed
//           </p>

//         </motion.div>

//       </div>

//     </section>
//   );
// }

// export default Stats;

import CountUp from "react-countup";

import { motion } from "framer-motion";

function Stats() {

  const stats = [
    {
      number: 15,
      suffix: "M+",
      text: "users",
    },
    {
      number: 2500,
      suffix: "Cr+",
      text: "rewards earned",
    },
    {
      number: 99,
      suffix: "%",
      text: "secure payments",
    },
  ];

  return (
    <section className="bg-black px-6 md:px-20 py-24">

      {/* Heading */}

      <motion.h1
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-5xl md:text-7xl font-bold text-center text-white mb-20"
      >
        trusted by <br />
        millions.
      </motion.h1>

      {/* Stats Grid */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

        {stats.map((item, index) => (

          <motion.div
            key={index}
            whileHover={{
              scale: 1.05,
              y: -10,
            }}
            className="bg-zinc-900 border border-zinc-700 rounded-3xl p-12 text-center shadow-[8px_8px_0px_#9333ea]"
          >

            {/* Number */}

            <h1 className="text-5xl md:text-6xl font-bold text-white">

              <CountUp
                end={item.number}
                duration={3}
                enableScrollSpy
              />

              {item.suffix}

            </h1>

            {/* Text */}

            <p className="text-zinc-400 text-xl mt-6">
              {item.text}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Stats;