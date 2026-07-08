"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import { journey } from "@/data/journey";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function Journey() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 75%", "end 40%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="py-20 md:py-28 bg-[var(--color-bg-elevated)] overflow-hidden">
      <div className="container-px mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Journey"
          title="My Journey"
          description="A timeline of my learning, internships, and software development journey."
        />

        <div ref={trackRef} className="relative mt-16 md:mt-24">
          {/* base track */}
          <div
            className="absolute top-0 bottom-0 left-4 md:left-1/2 w-px md:-translate-x-1/2 bg-[var(--color-border)]"
            aria-hidden="true"
          />
          {/* animated glowing fill, grows as the section scrolls into view */}
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute top-0 bottom-0 left-4 md:left-1/2 w-px md:-translate-x-1/2"
            aria-hidden="true"
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background: "linear-gradient(180deg, var(--accent), var(--accent-2))",
                boxShadow: "0 0 12px var(--accent-glow)",
              }}
            />
          </motion.div>

          <div className="space-y-14 md:space-y-6">
            {journey.map((item, i) => (
              <TimelineItem key={item.year} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -28 : 28, y: 16 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative md:py-6"
    >
      {/* dot */}
      <span
        className="absolute left-4 top-6 md:left-1/2 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 w-3.5 h-3.5 rounded-full border-2"
        style={{
          background: item.highlight ? "var(--accent)" : "var(--color-bg-elevated)",
          borderColor: "var(--accent)",
          boxShadow: "0 0 10px var(--accent-glow)",
        }}
        aria-hidden="true"
      />

      <div
        className={`pl-12 md:pl-0 md:w-[47%] ${
          isEven ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
        }`}
      >
        <JourneyCard item={item} align={isEven ? "right" : "left"} />
      </div>
    </motion.div>
  );
}

function JourneyCard({ item, align }) {
  const isHighlight = Boolean(item.highlight);
  const alignEnd = align === "right";

  return (
    <div
      className={`glass-card rounded-2xl p-6 ${
        isHighlight ? "md:p-7 ring-1 ring-[var(--accent)]/30" : ""
      }`}
    >
      {isHighlight && (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full mb-3 bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] text-[var(--color-bg)]">
          <Sparkles size={12} />
          Major Milestone
        </span>
      )}

      <p className="text-sm font-semibold tracking-wide text-gradient mb-1.5">{item.year}</p>
      <h3
        className={`font-semibold tracking-tight mb-2 ${
          isHighlight ? "text-xl md:text-2xl" : "text-lg"
        }`}
      >
        {item.title}
      </h3>
      <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-4">
        {item.description}
      </p>

      {item.achievements && (
        <ul
          className={`mb-4 space-y-1 ${alignEnd ? "md:text-right" : ""}`}
        >
          {item.achievements.map((a) => (
            <li key={a} className="text-sm text-[var(--color-text)] flex items-start gap-2 md:items-baseline">
              <span
                className={`hidden md:inline-block w-1 h-1 rounded-full shrink-0 mt-2 ${alignEnd ? "order-2" : ""}`}
                style={{ background: "var(--accent)" }}
              />
              <span className="md:hidden mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ background: "var(--accent)" }} />
              {a}
            </li>
          ))}
        </ul>
      )}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.06 } },
        }}
        className={`flex flex-wrap gap-2 ${alignEnd ? "md:justify-end" : ""}`}
      >
        {item.technologies.map((tech) => (
          <motion.span
            key={tech}
            variants={{
              hidden: { opacity: 0, y: 6 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.3 }}
            className="text-xs px-2.5 py-1 rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)]"
          >
            {tech}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
