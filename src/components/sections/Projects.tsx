"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import Badge from "../ui/Badge";
import { featuredProject } from "@/content/portfolio";
import {
  Activity,
  Brain,
  Dumbbell,
  LineChart,
  Shield,
  Sparkles,
  Timer,
  Zap,
  Github,
  ExternalLink,
} from "lucide-react";
import { getInViewProps, getReveal, getTransition, staggerContainer } from "@/lib/motion";

const capabilityIcons = [Brain, Activity, LineChart, Timer];
const signalHeights = [10, 16, 12, 20, 14, 18];

export default function Projects() {
  const reduceMotion = useReducedMotion();
  const inView = getInViewProps(reduceMotion);

  return (
    <section id="projects" className="section-pad py-20">
      <SectionHeading title="Featured Project" subtitle="Case Study" />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          className="glass relative overflow-hidden rounded-3xl p-8"
          variants={getReveal(reduceMotion, "scaleIn")}
          transition={getTransition(reduceMotion, "default")}
          {...inView}
        >
          <div className="absolute inset-0 ai-grid opacity-40" />
          <div className="absolute inset-0 scanline" />
          <div className="absolute -right-20 -top-16 h-44 w-44 rounded-full bg-neon-500/20 blur-3xl" />
          <div className="absolute -left-24 -bottom-16 h-52 w-52 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/60">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{featuredProject.domain}</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{featuredProject.status}</span>
            </div>

            <h3 className="mt-4 text-3xl font-semibold sm:text-4xl">
              {featuredProject.name}
              <span className="mt-2 block text-base text-neon-400">{featuredProject.subtitle}</span>
            </h3>
            <p className="mt-4 text-sm text-white/70 sm:text-base">{featuredProject.summary}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {featuredProject.stack.map((tag) => (
                <Badge key={tag} label={tag} />
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {featuredProject.metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50">{metric.label}</p>
                  <p className="mt-2 text-sm font-semibold text-neon-400">{metric.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between gap-6">
              <div className="flex items-end gap-2">
                {signalHeights.map((height, index) => (
                  <motion.span
                    key={index}
                    className="w-2 rounded-full bg-gradient-to-b from-neon-500 to-emerald-400"
                    style={{ height }}
                    animate={
                      reduceMotion
                        ? { opacity: 0.8 }
                        : { height: [height * 0.6, height, height * 0.8], opacity: [0.6, 1, 0.8] }
                    }
                    transition={
                      reduceMotion
                        ? { duration: 0.01 }
                        : { duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: index * 0.15 }
                    }
                  />
                ))}
              </div>
              <div className="flex items-center gap-3 text-sm">
                <a href={featuredProject.links.github} className="flex items-center gap-2 text-white/70 hover:text-neon-400">
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a href={featuredProject.links.live} className="flex items-center gap-2 text-white/70 hover:text-neon-400">
                  <ExternalLink className="h-4 w-4" /> Live
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="space-y-6"
          variants={staggerContainer}
          {...inView}
        >
          <motion.div
            className="glass rounded-2xl p-6"
            variants={getReveal(reduceMotion, "fadeUp")}
            transition={getTransition(reduceMotion, "fast")}
          >
            <div className="flex items-center gap-3 text-neon-400">
              <Sparkles className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.3em]">Core design</p>
            </div>
            <h4 className="mt-3 text-lg font-semibold">Data-first coaching intelligence</h4>
            <p className="mt-2 text-sm text-white/70">
              Built around clean, structured training data so every insight and plan adjustment is grounded in measurable
              performance signals.
            </p>
            <div className="mt-4 space-y-2 text-sm text-white/70">
              {featuredProject.architecture.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <Shield className="mt-0.5 h-4 w-4 text-neon-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="glass rounded-2xl p-6"
            variants={getReveal(reduceMotion, "fadeUp")}
            transition={getTransition(reduceMotion, "fast")}
          >
            <div className="flex items-center gap-3 text-neon-400">
              <Dumbbell className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.3em]">Adaptive engine</p>
            </div>
            <h4 className="mt-3 text-lg font-semibold">Coach-like weekly progression logic</h4>
            <p className="mt-2 text-sm text-white/70">
              Plans respond to adherence, intensity feedback, and recovery patterns to progress, maintain, or deload each
              movement.
            </p>
            <div className="mt-4 grid gap-3 text-sm text-white/70">
              <div className="flex items-center gap-3">
                <Activity className="h-4 w-4 text-neon-400" />
                Performance trends across 30-day windows
              </div>
              <div className="flex items-center gap-3">
                <LineChart className="h-4 w-4 text-neon-400" />
                Volume balance and intensity distribution
              </div>
              <div className="flex items-center gap-3">
                <Timer className="h-4 w-4 text-neon-400" />
                Recovery signals from frequency + workload
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="mt-12 grid gap-6 lg:grid-cols-4"
        variants={staggerContainer}
        {...inView}
      >
        {featuredProject.capabilities.map((capability, index) => {
          const Icon = capabilityIcons[index % capabilityIcons.length];
          return (
            <motion.div
              key={capability.title}
              className="glass rounded-2xl p-5"
              variants={getReveal(reduceMotion, "blurIn")}
              transition={getTransition(reduceMotion, "fast")}
            >
              <div className="flex items-center gap-3 text-neon-400">
                <Icon className="h-5 w-5" />
                <h5 className="text-sm font-semibold">{capability.title}</h5>
              </div>
              <p className="mt-3 text-sm text-white/70">{capability.description}</p>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        className="mt-12 glass rounded-3xl p-8"
        variants={getReveal(reduceMotion, "scaleIn")}
        transition={getTransition(reduceMotion, "default")}
        {...inView}
      >
        <div className="flex items-center gap-3 text-neon-400">
          <Zap className="h-5 w-5" />
          <p className="text-sm uppercase tracking-[0.3em]">Build phases</p>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {featuredProject.phases.map((phase) => (
            <div key={phase.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h4 className="text-lg font-semibold">{phase.title}</h4>
              <p className="mt-2 text-sm text-neon-400">{phase.focus}</p>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                {phase.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <Sparkles className="mt-0.5 h-3 w-3 text-neon-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
