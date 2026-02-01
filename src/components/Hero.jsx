import React from "react";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight, fadeUp } from "../animations/variants";

export default function Hero() {
  return (
    <section
      id="hero"
      className="pt-32 bg-paletteBg relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[85vh]">
        
        {/* LEFT TEXT */}
        <motion.div
          className="lg:col-span-4 flex flex-col justify-center px-8"
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          

          <h1 className="text-5xl font-mont text-center leading-tight">
            Yoga <span className="text-paletteGreen">Club</span>
          </h1>

          <p className="mt-6 text-center font-open text-gray-700">
            This eco-friendly yoga studio boasts two NYC locations and offers
            both in-person and virtual classes.
          </p>

          <motion.button
            variants={fadeUp}
            className="mt-8 mx-auto border-2 border-gray-500 rounded-full px-10 py-3 uppercase text-sm hover:bg-gray-800 hover:text-white transition"
          >
            read more
          </motion.button>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="lg:col-span-8 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1599447421416-3414500d18a5)",
          }}
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        />
      </div>
    </section>
  );
}
