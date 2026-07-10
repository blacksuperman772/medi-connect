"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Stethoscope } from "lucide-react";

export default function SplashScreen() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("mc-splash-shown")) return;
    sessionStorage.setItem("mc-splash-shown", "1");
    setShow(true);
    const t = setTimeout(() => setShow(false), 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-24 h-24 rounded-full bg-surface-light flex items-center justify-center animate-pulse-soft">
            <Stethoscope className="text-brand-teal" size={44} />
          </div>
          <h1 className="mt-6 text-2xl font-bold text-brand-navy">MediConnect</h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-2 text-sm text-text-muted"
          >
            Your Health, Connected &amp; Cared For
          </motion.p>
          <p className="absolute bottom-8 text-xs text-text-muted">
            Powered by KnoxxTech
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
