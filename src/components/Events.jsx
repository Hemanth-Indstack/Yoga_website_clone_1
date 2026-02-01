import React from "react";
import { motion } from "framer-motion";
import { fadeUp, fadeLeft, fadeRight } from "../animations/variants";

export default function Events() {
  return (
    <section
      id="events"
      className="relative py-32 bg-white overflow-hidden"
    >
      {/* BACKGROUND YOGA IMAGE (SUBTLE, NON-INTRUSIVE) */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{
          backgroundImage:
            "url(https://wallpaperaccess.com/full/139142.jpg)",
        }}
      />

      {/* CONTENT */}
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-mont text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          All Events
        </motion.h2>

        <motion.p
          className="text-center text-gray-500 mt-4"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Discover upcoming yoga courses and community gatherings
        </motion.p>

        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* LEFT COLUMN */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-20"
          >
            {[
              "Traditional Yoga Course",
              "Raj Yoga with Ivana",
              "Community Yoga Class",
            ].map((title, i) => (
              <div key={i}>
                <h4 className="font-mont text-xl text-center">
                  {title}
                </h4>

                <p className="text-center text-sm text-gray-500 mt-2">
                  Tue, May {18 - i}, 8:00 PM
                </p>

                <p className="text-center text-gray-600 mt-4">
                  A mindful yoga experience focused on breath and balance.
                </p>

                <div className="text-center mt-4">
                  <button className="border-b border-gray-400 text-sm uppercase">
                    learn more
                  </button>
                </div>
              </div>
            ))}
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-20 lg:translate-y-16"
          >
            {[
              "English Yoga Flow & Tea",
              "Pregnancy Yoga",
              "Free Yoga",
            ].map((title, i) => (
              <div key={i}>
                <h4 className="font-mont text-xl text-center">
                  {title}
                </h4>

                <p className="text-center text-sm text-gray-500 mt-2">
                  Fri, May {5 + i}, 7:00 PM
                </p>

                <p className="text-center text-gray-600 mt-4">
                  A gentle class designed to restore energy and calm.
                </p>

                <div className="text-center mt-4">
                  <button className="border-b border-gray-400 text-sm uppercase">
                    learn more
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
