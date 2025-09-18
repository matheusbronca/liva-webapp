"use client";

import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4, // fundo mantém fade-in original
      when: "beforeChildren",
      staggerChildren: 0.15, // animações mais rápidas
    },
  },
};

const circleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 500,
      damping: 20,
      delay: 0.2,
    },
  },
};

const messageVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
};

export const SuccessSubmit = () => {
  return (
    <motion.div
      className="absolute top-0 left-0 size-full bg-[#f5f5f5] flex flex-col justify-center items-center gap-4 px-8 text-center z-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="p-6 rounded-full bg-secondary-100 aspect-square flex items-center justify-center"
        variants={circleVariants}
      >
        <motion.svg
          width="41"
          height="33"
          viewBox="0 0 41 33"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Traçado animado */}
          <motion.path
            d="M34.2719 0.208496L15.1453 19.335L6.72832 10.918L0 17.6465L15.1453 32.7915L41 6.93682L34.2719 0.208496Z"
            stroke="#1AA584"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="transparent"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.8, ease: "easeInOut" }}
            style={{ position: "relative", zIndex: 2 }}
          />

          {/* Preenchimento após traçado */}
          <motion.path
            d="M34.2719 0.208496L15.1453 19.335L6.72832 10.918L0 17.6465L15.1453 32.7915L41 6.93682L34.2719 0.208496Z"
            fill="#1AA584"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 1.6 }}
            style={{ position: "absolute", zIndex: 1 }}
          />
        </motion.svg>
      </motion.div>

      <motion.h3
        className="font-bold text-secondary-600 text-lg"
        variants={messageVariants}
      >
        Mensagem enviada com sucesso!
      </motion.h3>

      <motion.div
        className="font-medium text-[#6F6F6F]"
        variants={messageVariants}
      >
        Aguarde que em instantes entraremos em contato.
      </motion.div>
    </motion.div>
  );
};
