import React from "react";
import { motion } from "framer-motion";
import { fadeUp, fadeRight } from "../animations/variants";

const classCards = [
  {
    label: "Classes",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b", // group yoga class
  },
  {
    label: "Instructors",
    image:
      "https://images.unsplash.com/photo-1599447421416-3414500d18a5", // yoga instructor
  },
  {
    label: "Education",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773", // learning / calm study yoga
  },
  {
    label: "Events",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a", // yoga event / group session
  },
];

export default function Classes() {
  return (
    <section id="classes" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* SECTION TITLE */}
        <motion.h2
          className="text-4xl font-mont text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Yoga Classes &amp; Events
        </motion.h2>

        {/* IMAGE TILES */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {classCards.map((item, i) => (
            <motion.div
              key={item.label}
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative h-[320px] rounded-2xl overflow-hidden"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-black/30" />

              {/* CENTER BUTTON */}
              <button className="absolute inset-0 m-auto w-fit h-fit bg-white rounded-full px-8 py-3 uppercase text-sm">
                {item.label}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
