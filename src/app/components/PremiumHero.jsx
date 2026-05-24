import { motion, useMotionValue, useTransform, useSpring } from "motion/react";
import { ChevronDown, Power, Volume2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";

// Import video from assets folder
import bmwHeadlightVideo from "../assests/bmw.mp4";
import bmwColdStartSound from "../assests/bmw_coldstart.mp3";

export function PremiumHero() {
  const [engineStarted, setEngineStarted] = useState(false);
  const [showStartButton, setShowStartButton] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const audioRef = useRef(null);

  const rotateX = useSpring(
      useTransform(mouseY, [-300, 300], [5, -5]),
      {
        stiffness: 100,
        damping: 30,
      }
  );

  const rotateY = useSpring(
      useTransform(mouseX, [-300, 300], [-5, 5]),
      {
        stiffness: 100,
        damping: 30,
      }
  );

  // =========================
  // SCROLL FUNCTIONS
  // =========================

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleExploreModels = () => {
    scrollToSection("models");
  };

  const handleBuildBMW = () => {
    scrollToSection("configurator");
  };

  // =========================
  // MOUSE MOVE
  // =========================

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  // =========================
  // ENGINE START
  // =========================

  const handleEngineStart = () => {
    setEngineStarted(true);

    // Play BMW cold start sound
    if (audioRef.current) {
      audioRef.current.volume = 0.8;
      audioRef.current.currentTime = 0;

      audioRef.current.play().catch((err) => {
        console.error("Audio play failed:", err);

        setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.play().catch((e) => {
              console.error("Retry failed:", e);
            });
          }
        }, 100);
      });
    }

    // Play video
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Video play failed:", err);
      });
    }

    setTimeout(() => {
      setShowStartButton(false);
    }, 2000);
  };

  // =========================
  // AUTO PLAY VIDEO
  // =========================

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Auto-play failed:", err);
      });
    }
  }, []);

  return (
      <section
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative h-screen overflow-hidden bg-[--bmw-black]"
      >
        {/* Animated Grid Background */}
        <div className="absolute inset-0">
          <motion.div
              animate={{ opacity: [0.03, 0.08, 0.03] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0"
              style={{
                backgroundImage: `
              linear-gradient(rgba(28, 105, 212, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(28, 105, 212, 0.1) 1px, transparent 1px)
            `,
                backgroundSize: "50px 50px",
              }}
          />
        </div>

        {/* Dynamic Light */}
        <motion.div
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-[--bmw-blue]/20 to-transparent rounded-full blur-3xl"
        />

        {/* VIDEO */}
        <div className="relative h-full w-full">
          <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
              onLoadedData={() => setIsVideoLoaded(true)}
          >
            <source src={bmwHeadlightVideo} type="video/mp4" />
          </video>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Glow */}
          <motion.div
              animate={{
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-radial from-[--bmw-blue]/20 via-transparent to-transparent"
          />

          {/* ENGINE EFFECTS */}
          {engineStarted && (
              <>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0.6] }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-[--bmw-blue]/40 via-transparent to-transparent blur-3xl"
                />

                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 0.9 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="absolute left-[20%] top-[40%] w-[600px] h-32 bg-gradient-to-r from-white via-white/60 to-transparent blur-2xl origin-left"
                    style={{ transform: "skewY(-3deg)" }}
                />

                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 0.9 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="absolute left-[20%] top-[60%] w-[600px] h-32 bg-gradient-to-r from-white via-white/60 to-transparent blur-2xl origin-left"
                    style={{ transform: "skewY(3deg)" }}
                />
              </>
          )}
        </div>

        {/* AUDIO */}
        <audio ref={audioRef} preload="auto" className="hidden">
          <source src={bmwColdStartSound} type="audio/mpeg" />
        </audio>

        {/* CONTENT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <div className="text-center space-y-6 px-4">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
            >
              <motion.h1
                  className="text-6xl md:text-8xl lg:text-9xl text-white tracking-tight mb-4"
                  animate={engineStarted ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 0.5 }}
              >
                Sheer Driving
                <br />
                <span className="text-[--bmw-blue] text-glow">
                Pleasure
              </span>
              </motion.h1>

              <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="text-xl md:text-2xl text-[--bmw-silver] max-w-3xl mx-auto"
              >
                Experience the fusion of performance,
                innovation, and luxury
              </motion.p>
            </motion.div>

            {/* START BUTTON */}
            {showStartButton && (
                <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      delay: 1.5,
                      type: "spring",
                      stiffness: 200,
                    }}
                    onClick={handleEngineStart}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative px-12 py-6 bg-transparent border-2 border-[--bmw-blue] rounded-sm text-white overflow-hidden"
                >
                  <motion.div
                      className="absolute inset-0 bg-[--bmw-blue]"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                  />

                  <span className="relative z-10 flex items-center gap-3 text-lg">
                {engineStarted ? (
                    <>
                      <Volume2 className="w-6 h-6 animate-pulse" />
                      ENGINE STARTED
                    </>
                ) : (
                    <>
                      <Power className="w-6 h-6" />
                      START ENGINE
                    </>
                )}
              </span>
                </motion.button>
            )}

            {/* CTA BUTTONS */}
            {!showStartButton && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-4 justify-center flex-wrap"
                >
                  {/* EXPLORE MODELS */}
                  <motion.button
                      onClick={handleExploreModels}
                      whileHover={{
                        scale: 1.05,
                        boxShadow:
                            "0 0 30px rgba(28,105,212,0.6)",
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 bg-[--bmw-blue] text-white rounded-sm relative overflow-hidden"
                  >
                <span className="relative z-10">
                  Explore Models
                </span>
                  </motion.button>

                  {/* BUILD BMW */}
                  <motion.button
                      onClick={handleBuildBMW}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 glass-card text-white rounded-sm"
                  >
                    Build Your BMW
                  </motion.button>
                </motion.div>
            )}
          </div>

          {/* SCROLL */}
          <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                y: [0, 10, 0],
              }}
              transition={{
                opacity: { delay: 2, duration: 1 },
                y: { repeat: Infinity, duration: 2 },
              }}
              className="absolute bottom-12"
          >
            <div className="flex flex-col items-center gap-2 text-white/60">
            <span className="text-xs tracking-widest">
              SCROLL
            </span>

              <ChevronDown className="w-6 h-6" />
            </div>
          </motion.div>
        </div>
      </section>
  );
}