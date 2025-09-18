import { StaticImageData } from "next/image";
import Image from "next/image";
import BedroomsIcon from "@/icons/bedrooms.svg";
import SurveillanceIcon from "@/icons/surveillance.svg";

import { motion } from "motion/react";
import { cn } from "@/utils/ui";

export interface GridItemType {
  stage?: "inicial" | "final";
  type?: "cobertura" | "apartamento" | "studio";
  index: number;
  name: string;
  city: string;
  imgSrc: StaticImageData;
  isStarring?: boolean;
  description: string;
  neighborhood: string;
  isHighlighted?: boolean;
  isGatedCommunity?: boolean;
}

export const GridItem = ({
  name,
  city,
  imgSrc,
  isStarring = false,
  description,
  neighborhood,
  isHighlighted,
  isGatedCommunity = false,
  index,
}: GridItemType) => {
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3, margin: "0px 0px 100px 0px" }}
      transition={{ duration: 0.2, delay: (index % 9) * 0.05 }}
      className={cn([
        "group relative aspect-square rounded-sm overflow-hidden",
        isHighlighted && "md:col-span-2 md:row-span-2",
      ])}
    >
      <Image
        src={imgSrc}
        alt={`${name} - ${description}`}
        width={isHighlighted ? 570 : 270}
        className="size-full object-cover"
        quality={100}
      />
      <div className="size-full absolute top-0 left-0 bg-gradient-to-t from-black opacity-60 to-transparent transition-all duration-200 ease-out group-hover:scale-y-[120%] group-hover:opacity-80" />
      <div
        className={cn([
          "flex flex-col justify-end text-white text-sm size-full absolute top-0 left-0",
          !isHighlighted && "px-6 py-[54px] md:py-[29px]",
          isHighlighted &&
          "px-6 md:px-[43px] py-[54px] md:translate-y-[180px] hover:translate-y-0 transition-transform duration-200 ease-out",
        ])}
      >
        {isStarring && (
          <small
            className={cn([
              "inline-flex max-w-fit items-center justify-center rounded-sm bg-white text-black uppercase font-medium text-xs p-[14px] leading-[120%] mb-[18px]",
              !isHighlighted && "hidden",
            ])}
          >
            Pré lançamento
          </small>
        )}
        <h3
          className={cn([
            "uppercase font-medium text-base",
            isHighlighted && "md:text-lg",
          ])}
        >
          {name}
        </h3>
        <div
          className={cn([
            "mt-6 hidden md:block",
            !isHighlighted && "md:hidden",
          ])}
        >
          <div className="flex gap-10 font-medium">
            <div>
              <small className="text-xs">Cidade</small>
              <div className="font-bold text-sm">{city}</div>
            </div>
            <div>
              <small className="text-xs">Bairro</small>
              <div className="font-bold text-sm">{neighborhood}</div>
            </div>
          </div>
          <div className="mt-10 font-medium flex flex-col gap-3">
            <div className="flex items-center gap-[14px]">
              <BedroomsIcon className="text-secondary-500 w-[19px]" />
              {description}
            </div>
            {isGatedCommunity && (
              <div className="flex items-center gap-[14px]">
                <SurveillanceIcon className="text-secondary-500 w-[19px]" />
                Condomínio Fechado
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.li>
  );
};
