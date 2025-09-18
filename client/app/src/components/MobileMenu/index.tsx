"use client";

import { motion, AnimatePresence } from "motion/react";
import { Link } from "@/components/ui/Link";
import WhatsAppIcon from "@/icons/whatsapp.svg";
import FacebookIcon from "@/icons/facebook.svg";
import InstagramIcon from "@/icons/instagram.svg";
import { useMenuStore } from "./store";

import type { Variants } from "motion/react";

// Outer container animation
const containerVariants: Variants = {
  initial: { scaleY: 0 },
  animate: {
    scaleY: 1,
    transition: {
      duration: 0.1125, // 0.225 × 0.5
      ease: [0.4, 0, 0.2, 1],
      when: "beforeChildren",
      delayChildren: 0.0375, // 0.075 × 0.5
    },
  },
  exit: {
    scaleY: 0,
    transition: {
      duration: 0.075, // 0.15 × 0.5
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

// Menu items group
const menuGroupVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05625, // 0.1125 × 0.5
    },
  },
};

// Social links group (delayed after menu)
const socialGroupVariants = {
  initial: {},
  animate: {
    transition: {
      delayChildren: 0.375, // 0.75 × 0.5
      staggerChildren: 0.05625, // 0.1125 × 0.5
    },
  },
};

// WhatsApp button (delayed after social)
const whatsappVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.75, // 1.5 × 0.5
    },
  },
  exit: { opacity: 0, y: 20 },
};

// Shared item animation
const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 20 },
};
export const MobileMenu = () => {
  const { isOpen } = useMenuStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-menu"
          initial="initial"
          animate="animate"
          exit="exit"
          variants={containerVariants}
          className="fixed origin-top flex flex-col pt-24 top-0 size-full bg-white z-30 md:hidden md:pointer-events-none"
        >
          <nav className="py-10 px-6 [&_a]:text-lg [&_a]:font-medium">
            <motion.ul
              variants={menuGroupVariants}
              className="uppercase flex flex-col gap-8"
            >
              {[
                { href: "#", label: "Home" },
                { href: "#sobre", label: "Sobre a Liva" },
                { href: "#empreendimentos", label: "Empreendimentos" },
                { href: "#noticias", label: "Notícias" },
                { href: "#contato", label: "Contato" },
              ].map((item) => (
                <motion.li key={item.href} variants={itemVariants}>
                  <Link href={item.href}>{item.label}</Link>
                </motion.li>
              ))}
            </motion.ul>
          </nav>

          <motion.div
            variants={socialGroupVariants}
            className="flex flex-col px-6 gap-4"
          >
            <motion.div
              variants={itemVariants}
              className="text-black text-sm leading-1 font-medium"
            >
              Acompanhe nas redes
            </motion.div>
            <motion.ul className="mb-4 flex items-center gap-[14px] [&_a]:text-black">
              <motion.li variants={itemVariants}>
                <Link href="#facebook">
                  <FacebookIcon className="size-7" />
                </Link>
              </motion.li>
              <motion.li variants={itemVariants}>
                <Link href="#instagram">
                  <InstagramIcon className="size-7" />
                </Link>
              </motion.li>
            </motion.ul>
          </motion.div>

          <motion.div
            variants={whatsappVariants}
            className="mt-auto py-5 px-6 bg-[#F2F2F2]"
          >
            <a
              href="#whatsapp"
              className="w-full justify-center py-4 px-5 rounded-sm flex gap-2 items-center bg-secondary-500 text-white text-xs uppercase font-medium hover:!text-white hover:bg-secondary-600"
            >
              <WhatsAppIcon className="size-[18px]" />
              WhatsApp
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
