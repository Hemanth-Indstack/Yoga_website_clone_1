import React from "react";
import { motion } from "framer-motion";
import {
  fadeUp,
  scaleIn,
  staggerContainer,
  cardReveal,
} from "../animations/variants";

export default function Community() {
  return (
    <section
      id="community"
      className="relative bg-[#6fa79b] py-32 overflow-hidden"
    >
      {/* BACKGROUND IMAGE SLAB */}
      <div
        className="absolute inset-x-0 top-0 h-[70%] bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1506126613408-eca07ce68773)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <motion.h2
          className="text-white text-4xl lg:text-5xl font-mont text-center max-w-3xl mx-auto"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Welcome to our community of yoga practitioners
        </motion.h2>

        {/* CTA */}
        <motion.button
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 mx-auto block border-2 border-white rounded-full px-10 py-3 uppercase text-sm text-white hover:bg-white hover:text-[#6fa79b] transition"
        >
          Join the Club
        </motion.button>

        {/* FLOATING CARDS — PROPERLY ANIMATED */}
        <motion.div
          className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
        >
          {[
            "Hatha Yoga",
            "Hatha Vinyasa",
            "Pilates",
            "Iyengar",
            "Kundalini",
          ].map((title, i) => (
            <motion.div
              key={i}
              variants={cardReveal}
              className={`bg-white rounded-2xl p-8 text-center shadow-xl ${
                i % 2 === 0 ? "lg:translate-y-10" : "lg:-translate-y-6"
              }`}
            >
              <div
                className="w-32 h-32 mx-auto rounded-full bg-cover bg-center"
                style={{
                  backgroundImage: `url(https://images.unsplash.com/photo-15${
                    40 + i
                  }60662256-21a4b68f2da1)`,
                }}
              />

              <h4 className="mt-6 font-mont text-xl">{title}</h4>

              <p className="mt-4 text-gray-600 text-sm">
                Carefully designed yoga sessions for balance and strength.
              </p>

              <button className="mt-4 border-b border-[#6fa79b] text-[#6fa79b] uppercase text-xs">
                more
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
