"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import { skillGroups } from "@/content/portfolio";
import { getInViewProps, getReveal, getTransition } from "@/lib/motion";

export default function Skills() {
  const reduceMotion = useReducedMotion();
  const inView = getInViewProps(reduceMotion);
  return (
    <section id="skills" className="section-pad py-20">
      <SectionHeading title="Skills" subtitle="Expertise" />
      <div className="grid gap-6 lg:grid-cols-2">
        {skillGroups.map((group) => (
          <Card key={group.title} className="space-y-4">
            <motion.h3
              className="text-lg font-semibold"
              variants={getReveal(reduceMotion, "fadeUp")}
              transition={getTransition(reduceMotion, "fast")}
              {...inView}
            >
              {group.title}
            </motion.h3>
            <div className="space-y-3">
              {group.skills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-white/70">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <motion.div
                      className="h-2 rounded-full bg-neon-500"
                      style={{ transformOrigin: "left" }}
                      initial={reduceMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: skill.level / 100 }}
                      viewport={reduceMotion ? undefined : { once: true, margin: "-100px" }}
                      transition={getTransition(reduceMotion, "slow")}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
