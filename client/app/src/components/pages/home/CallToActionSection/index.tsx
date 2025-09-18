"use client";

import { Link } from "@/components/ui/Link";
import { HeroImage } from "./HeroImage";
import { motion } from "motion/react";
import { useState, useEffect } from "react";

export const CallToActionSection = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 768px)").matches);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <section className="px-6 py-16 flex items-center md:mx-auto md:max-w-7xl md:gap-[130px]">
      <HeroImage />
      {!isMobile ? (
        <motion.div
          className="md:max-w-[540px]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
        >
          <motion.h2
            variants={itemVariants}
            className="text-[28px] md:text-[48px] font-light text-secondary-900 leading-[120%] text-balance max-w-[280px] md:max-w-none"
          >
            Construímos confiança e{" "}
            <motion.strong
              variants={itemVariants}
              className="font-medium text-secondary-500"
            >
              realizamos sonhos!
            </motion.strong>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mt-6 mb-12 text-sm md:text-lg text-[#393939] font-light leading-[160%] text-pretty md:text-balance"
          >
            Na Liva, cada projeto é planejado para facilitar a vida dos
            moradores, trazendo uma sensação máxima de bem-estar. Espaços que
            abrigam histórias de vida e que são desenvolvidos para que você viva
            momentos incríveis ao lado da sua família.
          </motion.p>

          <motion.div variants={itemVariants}>
            <Link href="#saiba-mais" type="button" className="w-[128px]">
              Saiba mais
            </Link>
          </motion.div>
        </motion.div>
      ) : (
        <div className="md:max-w-[540px]">
          <h2 className="text-[28px] md:text-[48px] font-light text-secondary-900 leading-[120%] text-balance max-w-[280px] md:max-w-none">
            Construímos confiança e{" "}
            <strong className="font-medium text-secondary-500">
              realizamos sonhos!
            </strong>
          </h2>

          <p className="mt-6 mb-12 text-sm md:text-lg text-[#393939] font-light leading-[160%] text-pretty md:text-balance">
            Na Liva, cada projeto é planejado para facilitar a vida dos
            moradores, trazendo uma sensação máxima de bem-estar. Espaços que
            abrigam histórias de vida e que são desenvolvidos para que você viva
            momentos incríveis ao lado da sua família.
          </p>

          <div>
            <Link href="#saiba-mais" type="button" className="w-[128px]">
              Saiba mais
            </Link>
          </div>
        </div>
      )}
    </section>
  );
};
