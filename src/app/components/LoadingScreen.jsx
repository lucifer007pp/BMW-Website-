import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
      <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[--bmw-black]"
      >
        <div className="text-center space-y-8">
          {/* BMW Logo Animation */}
          <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative mx-auto w-32 h-32"
          >
            {/* Outer Circle */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-4 border-[--bmw-blue] opacity-20"
            />

            {/* BMW Roundel */}
            <div className="absolute inset-0 rounded-full border-4 border-white overflow-hidden">
              {/* Top Left - Blue */}
              <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[--bmw-blue]" />
              {/* Top Right - White */}
              <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-white" />
              {/* Bottom Left - White */}
              <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-white" />
              {/* Bottom Right - Blue */}
              <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[--bmw-blue]" />

              {/* Center Circle */}
              <div className="absolute inset-[25%] rounded-full border-2 border-white bg-transparent" />
            </div>

            {/* Glow Effect */}
            <motion.div
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-[--bmw-blue] blur-2xl opacity-30"
            />
          </motion.div>

          {/* BMW Text */}
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
          >
            <h1 className="text-5xl tracking-[0.3em] text-white mb-2">BMW</h1>
            <p className="text-sm tracking-widest text-[--bmw-silver] uppercase">
              The Ultimate Driving Machine
            </p>
          </motion.div>

          {/* Progress Bar */}
          <div className="w-64 mx-auto space-y-2">
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-[--bmw-blue] to-[--bmw-accent] relative"
              >
                <motion.div
                    animate={{ x: [-20, 60] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                />
              </motion.div>
            </div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-xs text-[--bmw-silver] text-center"
            >
              {progress}%
            </motion.p>
          </div>

          {/* Loading Text */}
          <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center justify-center gap-2 text-[--bmw-silver] text-sm"
          >
            <span>INITIALIZING</span>
            <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
              ...
            </motion.span>
          </motion.div>
        </div>
      </motion.div>
  );
}