import { X, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion, Variants } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

export const ProblemSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-yellow-100 via-blue-100 to-pink-100">
      <div className="container px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800">
            Why Mtaalopp Is Radically Different
          </motion.h2>
          <motion.p variants={itemVariants} className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Not just another delivery app - a building-specific marketplace.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {/* Card 1: Glovo/Jumia */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <Card className="p-6 bg-white/80 rounded-2xl shadow-lg h-full backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <X className="h-8 w-8 text-red-500 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg mb-1">Glovo/Jumia/Uber Eats</p>
                  <p className="text-gray-600">Shows you restaurants 10km away across the entire city.</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Card 2: Mtaalopp */}
          <motion.div variants={itemVariants} className="md:col-span-1">
            <Card className="p-6 bg-white/80 rounded-2xl shadow-lg h-full backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <Check className="h-8 w-8 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg mb-1">Mtaalopp</p>
                  <p className="text-gray-700">Only shows vendors inside YOUR building or within 500m.</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Card 3: Mtaalopp */}
          <motion.div variants={itemVariants} className="md:col-span-1">
            <Card className="p-6 bg-white/80 rounded-2xl shadow-lg h-full backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <Check className="h-8 w-8 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg mb-1">Mtaalopp</p>
                  <p className="text-gray-700">5-15 minute delivery from your building community.</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Card 4: Generic Apps */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <Card className="p-6 bg-white/80 rounded-2xl shadow-lg h-full backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <X className="h-8 w-8 text-red-500 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg mb-1">Generic Apps</p>
                  <p className="text-gray-600">45-60 minute delivery from strangers across town.</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Card 5: Location-Based Apps */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <Card className="p-6 bg-white/80 rounded-2xl shadow-lg h-full backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <X className="h-8 w-8 text-red-500 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg mb-1">Location-Based Apps</p>
                  <p className="text-gray-600">Choose your neighborhood or area - still too broad.</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Card 6: Mtaalopp */}
          <motion.div variants={itemVariants} className="md:col-span-1">
            <Card className="p-6 bg-white/80 rounded-2xl shadow-lg h-full backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <Check className="h-8 w-8 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg mb-1">Mtaalopp</p>
                  <p className="text-gray-700">Your apartment building IS your marketplace - no choosing.</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
