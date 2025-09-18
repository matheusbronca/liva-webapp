"use client";

import { useRef } from "react";
import {
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
  motion,
} from "motion/react";
import Image from "next/image";
import heroImg from "@/assets/images/hero.jpg";

const MotionImage = motion.create(Image);

export const HeroImage = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Smooth the scrollYProgress value with a spring
  const springScrollProgress = useSpring(scrollYProgress, {
    stiffness: 80, // Adjust stiffness for more or less resistance
    damping: 20, // Adjust damping for more or less bounce
    restDelta: 0.00001,
  });
  const y = useTransform(springScrollProgress, [0, 1], [-130, -228]);
  const objectPosition = useMotionTemplate`0px ${y}px`;

  return (
    <div
      ref={ref}
      className="relative max-h-[480px] min-w-[480px] overflow-hidden hidden md:block"
    >
      <MotionImage
        src={heroImg}
        alt="Teste"
        width={480}
        className="mask-[url(/mask.svg)] mask-no-repeat mask-size-[480px]"
        style={{ objectPosition }}
      />
    </div>
  );
};
