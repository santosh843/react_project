import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <motion.section
      id="about"
      className="bg-gray-950 px-4 py-24 text-white"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-teal-400">
          Python • AWS • Data Engineering
        </p>
        <h2 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Building reliable backend and cloud data solutions.
        </h2>
        <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-300">
          I'm Sai Santosh, a Senior Python Developer with 11+ years of
          software development experience. I build backend services, REST APIs,
          data processing workflows, and cloud-based applications, with a focus
          on Python, SQL, AWS, and data engineering.
        </p>
        <p className="mx-auto mt-5 max-w-3xl leading-7 text-gray-400">
          My experience spans financial services, telecommunications, and
          engineering environments. I enjoy solving practical problems with
          maintainable code, thoughtful data design, automated testing, and
          dependable delivery practices.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#projects" className="rounded-lg bg-teal-400 px-6 py-3 font-semibold text-gray-950 transition hover:bg-teal-300">
            Explore my work
          </a>
          <a href="https://github.com/santosh843" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-gray-600 px-6 py-3 font-semibold text-white transition hover:border-teal-400 hover:text-teal-300">
            GitHub profile
          </a>
        </div>
      </div>
    </motion.section>
  );
}

export default About;
