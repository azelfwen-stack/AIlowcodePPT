import { ReactNode } from "react";
import { motion } from "motion/react";

export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`py-24 lg:py-32 relative ${className}`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {children}
      </div>
    </motion.section>
  );
}

export function SectionHeading({
  title,
  subtitle,
  pill,
}: {
  title: string;
  subtitle?: string;
  pill?: string;
}) {
  return (
    <div className="mb-16 md:mb-24 flex flex-col items-start max-w-3xl">
      {pill && (
        <span className="mb-4 inline-flex items-center rounded-full bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
          {pill}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-heading font-medium tracking-tight text-slate-900 mb-6">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-sans">
          {subtitle}
        </p>
      )}
    </div>
  );
}
