import React from "react";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "../animations/variants";

export default function Interlock() {
  return (
    <section className="py-32 bg-[#6fa79b]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-0">
        
        {/* IMAGE */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:col-span-7 h-[520px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://wallpaperaccess.com/full/139142.jpg)",
          }}
        />

        {/* TEXT BLOCK */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:col-span-5 bg-white rounded-tr-3xl rounded-br-3xl p-12 flex flex-col justify-center"
        >
          <h2 className="font-mont text-3xl">
            Yoga for Flexible Mind and Body
          </h2>

          <p className="mt-6 text-gray-600">
            Thoughtfully guided sessions designed to improve flexibility,
            balance, and inner calm.
          </p>

          <button className="mt-8 w-fit border-2 border-gray-500 rounded-full px-8 py-2 uppercase text-sm hover:bg-gray-800 hover:text-white transition">
            read more
          </button>
        </motion.div>

      </div>
    </section>
  );
}
