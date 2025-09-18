"use client";
import { cn } from "@/utils/ui";
import { FC } from "react";

import Image from "next/image";

import { motion } from "motion/react";

import consultant__1 from "@/assets/images/consultant-1.png";
import consultant__2 from "@/assets/images/consultant-2.png";
import consultant__3 from "@/assets/images/consultant-3.png";

const textVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const childVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export const Consultants: FC<{ className?: string }> = ({ className }) => {
  return (
    <div
      className={cn([
        "flex flex-col items-center justify-center mt-[40px]",
        className,
      ])}
    >
      <motion.h3
        className="text-white font-light text-xs mb-2"
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
        }}
      >
        Consultores online
      </motion.h3>
      <motion.ul
        className="flex items-center justify-center [&>li+li]:-ml-4"
        initial="hidden"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.25,
            },
          },
        }}
        whileInView="visible"
        viewport={{
          once: true,
          amount: 1,
          margin: "0px 0px -50px 0px",
        }}
      >
        <motion.li variants={childVariants}>
          <Image
            src={consultant__1}
            alt="Consultor do Edifício Barra View"
            width={54}
          />
        </motion.li>
        <motion.li variants={childVariants}>
          <Image
            src={consultant__2}
            alt="Consultor do Edifício Barra View"
            width={54}
          />
        </motion.li>
        <motion.li variants={childVariants}>
          <Image
            src={consultant__3}
            alt="Consultor do Edifício Barra View"
            width={54}
          />
        </motion.li>
      </motion.ul>
    </div>
  );
};
