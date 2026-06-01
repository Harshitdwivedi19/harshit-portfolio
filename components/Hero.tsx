"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
  className="min-h-screen flex items-center justify-center text-center px-6 pt-24"
>
      <div>
        <motion.h1
          initial={{ opacity:0,y:30 }}
          animate={{ opacity:1,y:0 }}
          transition={{ duration:0.7 }}
          className="text-6xl md:text-8xl font-bold"
        >
          Harshit
          <span className="gradient-text">
            {" "}Dwivedi
          </span>
        </motion.h1>

        <motion.h2
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:0.3 }}
          className="mt-6 text-2xl text-gray-300"
        >
          AI Developer • Data Scientist • ML Researcher
        </motion.h2>

        <motion.p
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:0.6 }}
          className="max-w-2xl mx-auto mt-8 text-gray-400"
        >
          Building intelligent systems,
          AI agents and data-driven solutions.
        </motion.p>

        <div className="mt-10 flex gap-5 justify-center">
          <a
  href="#projects"
  className="px-6 py-3 rounded-xl bg-blue-600 hover:scale-105 transition"
>
  Projects
</a>

          <a
  href="/resume.pdf"
  download
  className="px-6 py-3 rounded-xl border border-gray-600 hover:bg-white hover:text-black transition"
>
  Download Resume
</a>
        </div>
      </div>
    </section>
  );
}