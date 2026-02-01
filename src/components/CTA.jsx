import React from "react";
import { motion } from "framer-motion";
import { scaleIn, fadeUp } from "../animations/variants";

export default function CTA() {
  return (
    <section className="relative py-40 bg-[#6fa79b] overflow-hidden">
      
      {/* WHITE BACK SLAB */}
      <div className="absolute inset-x-0 top-0 h-32 bg-white" />

      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative max-w-3xl mx-auto bg-gray-100 rounded-2xl px-10 py-20 text-center"
      >
        <h2 className="font-mont text-4xl">
          Turn up the heat on your goals!
        </h2>

        <p className="mt-6 text-gray-600">
          Elevate your body and mind with structured yoga programs and expert
          guidance.
        </p>

        <motion.button
          variants={fadeUp}
          className="mt-10 border-2 border-gray-500 rounded-full px-10 py-3 uppercase text-sm hover:bg-gray-800 hover:text-white transition"
        >
          Join the Club
        </motion.button>
      </motion.div>
    </section>
  );
}
