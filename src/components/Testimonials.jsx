import { motion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";

import { Autoplay } from "swiper/modules";

import "swiper/css";

function Testimonials() {

  const reviews = [
    {
      name: "Rahul",
      text: "best credit card payment experience ever.",
    },
    {
      name: "Ananya",
      text: "the rewards and cashback are unbelievable.",
    },
    {
      name: "Karthik",
      text: "premium ui and smooth payment experience.",
    },
    {
      name: "Priya",
      text: "absolutely love the rewards and coins system.",
    },
  ];

  return (
    <section className="bg-black px-6 md:px-20 py-24 overflow-hidden">

      {/* Heading */}

      <motion.h1
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-5xl md:text-7xl font-bold text-center text-white mb-20"
      >
        loved by <br />
        members.
      </motion.h1>

      {/* Swiper Carousel */}

      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        breakpoints={{
          768: {
            slidesPerView: 3,
          },
        }}
        modules={[Autoplay]}
      >

        {reviews.map((review, index) => (

          <SwiperSlide key={index}>

            <motion.div
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              className="bg-zinc-900 border border-zinc-700 rounded-3xl p-10 shadow-[8px_8px_0px_#ffffff] duration-300 h-[250px]"
            >

              {/* Name */}

              <h1 className="text-2xl font-bold text-white">
                {review.name}
              </h1>

              {/* Review */}

              <p className="text-zinc-400 mt-6 leading-7 text-lg">
                "{review.text}"
              </p>

              {/* Stars */}

              <div className="flex gap-1 mt-8 text-yellow-400 text-xl">

                ★ ★ ★ ★ ★

              </div>

            </motion.div>

          </SwiperSlide>

        ))}

      </Swiper>

    </section>
  );
}

export default Testimonials;