"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <AnimatePresence>
      {progress > 0.01 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed top-0 left-0 right-0 z-[100] h-[2px]"
        >
          <div
            className="h-full transition-all duration-150"
            style={{
              width: `${progress * 100}%`,
              background: "linear-gradient(90deg, #a8874e, #c9a96e, #dfc090)",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
