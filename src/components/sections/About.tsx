"use client";

import { motion, useReducedMotion } from "framer-motion";
import Card from "../ui/Card";
import SectionHeading from "../ui/SectionHeading";
import { profile, stats } from "@/content/portfolio";
import { getInViewProps, getReveal, getTransition } from "@/lib/motion";

export default function About() {
  const reduceMotion = useReducedMotion();
  const inView = getInViewProps(reduceMotion);
  return (
    <section id="about" className="section-pad py-20">
      <SectionHeading title="About" subtitle="Overview" />
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <div className="space-y-4 text-white/70">
            <p>I am an AI Engineer focused on building production-ready machine learning systems.</p>
            <p>
              My work centers on designing structured AI architectures where deterministic logic, data pipelines, and LLM
              components integrate seamlessly.
            </p>
            <p>
              I specialize in backend AI systems using Python, FastAPI, Docker, and cloud-based deployment transforming ML
              concepts into scalable applications.
            </p>
          </div>
          <div className="mt-6 grid gap-3 text-sm text-white/70">
            <p>Location: {profile.location}</p>
            <p>Interests: AI architecture, ML systems, applied automation</p>
            <p>Current focus: Production AI platforms, scalable data pipelines, LLM tooling</p>
          </div>
        </Card>
        <div className="grid gap-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              className="glass rounded-2xl px-6 py-5"
              variants={getReveal(reduceMotion, "blurIn")}
              transition={getTransition(reduceMotion, "default")}
              {...inView}
            >
              <p className="text-3xl font-semibold text-neon-400">{stat.value}</p>
              <p className="text-sm text-white/60">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
