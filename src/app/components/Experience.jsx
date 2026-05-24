import { motion, useScroll, useTransform } from "motion/react";
import { Play } from "lucide-react";
import { useRef } from "react";

export function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
      <section
          ref={containerRef}
          id="experience"
          className="relative py-32 bg-[--bmw-dark] overflow-hidden"
      >
        <motion.div style={{ scale, opacity }} className="relative max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
          >
            <h2 className="text-6xl md:text-7xl text-white mb-6">
              The BMW <span className="text-[--bmw-blue] text-glow">Experience</span>
            </h2>
            <p className="text-xl text-[--bmw-silver] max-w-2xl mx-auto">
              More than a car. It's a lifestyle.
            </p>
          </motion.div>

          {/* Cinematic Video Section */}
          <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative rounded-lg overflow-hidden group cursor-pointer"
          >
            {/* Background Image */}
            <div className="relative h-[600px]">
              <img
                  src="https://images.unsplash.com/photo-1663948573733-3539c76016e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
                  alt="BMW Driving Experience"
                  className="w-full h-full object-cover"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[--bmw-black] via-[--bmw-black]/40 to-transparent" />

              {/* Play Button */}
              <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  className="absolute inset-0 flex items-center justify-center"
              >
                <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-24 h-24 glass-card rounded-full flex items-center justify-center group-hover:bg-[--bmw-blue] transition-colors"
                >
                  <Play className="w-12 h-12 text-white ml-2" />
                </motion.button>
              </motion.div>

              {/* Animated Ring */}
              <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-white rounded-full"
              />
            </div>
          </motion.div>

          {/* Experience Stats */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              { value: "100+", label: "Years of Innovation" },
              { value: "2.5M+", label: "Vehicles Delivered Annually" },
              { value: "#1", label: "Premium Automotive Brand" },
            ].map((stat, index) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    className="text-center glass-card rounded-lg p-8"
                >
                  <motion.h3
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.3, type: "spring", stiffness: 200 }}
                      className="text-5xl text-[--bmw-blue] mb-2"
                  >
                    {stat.value}
                  </motion.h3>
                  <p className="text-[--bmw-silver]">{stat.label}</p>
                </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
  );
}