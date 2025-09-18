"use client";

import { useRef } from "react";

import Image from "next/image";
import ArrowIcon from "@/icons/right-arrow.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade, Autoplay } from "swiper/modules";

import { motion } from "motion/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import slide__1 from "@/assets/images/slide-1.png";
import slide__2 from "@/assets/images/slide-2.png";
import slide__3 from "@/assets/images/slide-3.png";
import { Link } from "@/components/ui/Link";

export const HeroSlider = () => {
  const prevButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="relative"
      role="region"
      aria-label="Carrossel de imagens do empreendimento Barra View"
    >
      <motion.div
        className="absolute top-0 -mt-[13.5%] md:mt-0 h-full md:size-full flex flex-col justify-center z-10 text-white px-6 md:left-1/2 md:-translate-x-1/2 md:max-w-5xl md:px-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <motion.small
          className="text-sm font-medium uppercase leading-[120%]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.07, duration: 0.25, ease: "easeOut" }}
        >
          Pré-lançamento
        </motion.small>

        <motion.h1
          className="text-[32px] md:text-[80px] font-bold leading-[120%]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.25, ease: "easeOut" }}
        >
          Barra View
        </motion.h1>

        <motion.div
          className="inline-flex items-center justify-center max-w-fit rounded-sm py-[6px] px-[10px] bg-primary-400 text-xs md:text-lg font-medium text-secondary-900 leading-[100%] mb-12 origin-left overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.25, ease: "easeOut" }}
          style={{ display: "inline-block" }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.25, ease: "easeOut" }}
            style={{ display: "inline-block" }}
          >
            Apartamento com 3 dormitórios sendo 1 suíte
          </motion.span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5, ease: "easeOut" }}
        >
          <Link
            type="button"
            variant="secondary"
            href="#saiba-mais"
            className="w-[128px] md:w-[174px]"
          >
            Saiba mais
          </Link>
        </motion.div>
      </motion.div>

      <Swiper
        modules={[EffectFade, Navigation, Autoplay]}
        effect="fade"
        autoplay
        navigation={{
          nextEl: ".swiper-next",
          prevEl: ".swiper-prev",
          disabledClass: "bg-black/40 !cursor-not-allowed",
        }}
        className="relative 
        [&_.swiper-slide]:after:absolute
        [&_.swiper-slide]:after:top-0
        [&_.swiper-slide]:after:size-full
      [&_.swiper-slide]:after:bg-black/40
        [&_.swiper-slide]:!h-[48vh] md:[&_.swiper-slide]:!h-auto [&_.swiper-slide]:!overflow-hidden [&_img]:!object-cover md:[&_img]:!object-none md:[&_img]:h-[80vh]"
        onBeforeInit={() => {
          prevButtonRef.current?.classList.replace("bg-black/40", "bg-black");
        }}
      >
        <div aria-live="polite">
          <SwiperSlide>
            <Image
              quality={100}
              className="object-[30%_-30px] h-[64vh] md:object-none"
              src={slide__1}
              alt="Vista da varanda de um apartamento do edifício Barra View, destacando o encontro entre o oceano e a paisagem urbana. A imagem revela uma churrasqueira integrada, evidenciando o ambiente voltado para lazer e convivência."
            />
          </SwiperSlide>
          <SwiperSlide>
            <Image
              quality={100}
              className="object-[74%] h-[50vh] md:h-auto md:object-none"
              src={slide__2}
              alt="Área da piscina do edifício Barra View, equipada com espreguiçadeiras e guarda-sóis, emoldurada por uma vista panorâmica do oceano que convida ao relaxamento e contemplação."
            />
          </SwiperSlide>
          <SwiperSlide>
            <Image
              quality={100}
              className="object-[60%] h-[50vh] md:h-auto md:object-none"
              src={slide__3}
              alt="Área gourmet do edifício Barra View ao entardecer, com varanda voltada para o oceano e céu pintado em tons quentes, criando uma atmosfera acolhedora e sofisticada para momentos de convivência."
            />
          </SwiperSlide>
        </div>

        <button
          ref={prevButtonRef}
          type="button"
          className="swiper-prev absolute bottom-0 left-6 md:left-0 md:-translate-y-1/2 md:top-1/2 z-10 flex items-center justify-center size-16 md:size-[100px] bg-black/40 text-white transition-colors duration-150 cursor-pointer"
          aria-label="Slide anterior"
          title="Anterior"
          aria-controls="swiper"
        >
          <ArrowIcon className="w-5 md:w-[28px] rotate-180" />
        </button>

        <button
          type="button"
          className="swiper-next absolute bottom-0 left-[88px] md:left-auto md:right-0 md:-translate-y-1/2 md:top-1/2 z-10 flex items-center justify-center size-16 md:size-[100px] bg-black text-white transition-colors duration-150 cursor-pointer"
          aria-label="Próximo slide"
          title="Próximo"
          aria-controls="swiper"
        >
          <ArrowIcon className="w-5 md:w-[28px]" />
        </button>
      </Swiper>
    </div>
  );
};
