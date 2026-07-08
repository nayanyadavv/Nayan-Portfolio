"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setLoading(false);
      document.documentElement.style.overflow = "";
    }, 2000);
    return () => {
      clearTimeout(timer);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={{
            y: "-100%",
            transition: { duration: 0.8, ease: [0.83, 0, 0.17, 1] },
          }}
        >
          <div className="overflow-hidden px-4">
            <motion.p
              initial={{ y: "115%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl font-semibold tracking-tightest sm:text-6xl"
            >
              Nayan <span className="text-gradient-brand">Yadav</span>
            </motion.p>
          </div>
          <motion.div
            className="mt-10 h-px w-44 origin-left bg-brand-gradient"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-6 text-xs uppercase tracking-[0.3em] text-muted"
          >
            Building the future
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
