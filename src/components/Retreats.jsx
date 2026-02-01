import React from "react";
import { motion } from "framer-motion";
import { fadeUp, fadeLeft } from "../animations/variants";

export default function Retreats() {
  return (
    <section className="relative py-40 bg-[#6fa79b] overflow-hidden">
      <motion.img
        src="https://tse3.mm.bing.net/th/id/OIP.keD0qPgLLNNd-5wIj6QPUgHaEK?w=1920&h=1080&rs=1&pid=ImgDetMain&o=7&rm=3"
        className="relative mx-auto w-[70%] rounded-3xl shadow-2xl"
        variants={fadeLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-[-120px] bg-white max-w-xl mx-auto rounded-2xl p-12 relative text-left"
      >
        <h4 className="uppercase tracking-wide text-sm text-gray-500">
          yoga studio
        </h4>
        <h2 className="text-3xl font-mont mt-2">Yoga Retreats</h2>
        <button className="mt-6 border-2 border-gray-500 rounded-full px-8 py-2 uppercase text-sm">
          read more
        </button>
      </motion.div>
    </section>
  );
}
