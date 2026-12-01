"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { EASE_OUT, Reveal, SectionHeading, Serif } from "@/components/landing/primitives";
import { FAQS } from "@/lib/landing/content";
import { cn } from "@/lib/utils";

export const Faq = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          id="faq-heading"
          eyebrow="FAQ"
          title={
            <>
              Questions, <Serif className="text-[1.08em] text-white/90">answered.</Serif>
            </>
          }
        />

        <Reveal className="mt-12">
          <ul className="divide-y divide-white/[0.06] rounded-3xl border border-white/[0.07] bg-white/[0.02]">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left sm:px-7"
                    >
                      <span className={cn("text-[15px] font-medium transition-colors sm:text-base", isOpen ? "text-white" : "text-white/75")}>
                        {item.q}
                      </span>
                      <span
                        className={cn(
                          "flex size-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "rotate-45 border-[#ff6a2b]/40 bg-[#ff6a2b]/15 text-[#ff8a5c]"
                            : "border-white/10 text-white/50",
                        )}
                      >
                        <Plus className="size-3.5" aria-hidden />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-a-${i}`}
                        role="region"
                        aria-labelledby={`faq-q-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-6 text-[15px] leading-relaxed text-white/55 sm:px-7">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};
