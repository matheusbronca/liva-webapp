import type { GridItemType } from "../GridItem";

import horizonteResidenceImg from "@/assets/images/horizonte-residence.png";

import oneTowerImg from "@/assets/images/one-tower.png";
import infinityCoastImg from "@/assets/images/infinity-coast.png";
import skylineTowerImg from "@/assets/images/skyline-tower.png";
import grandePlaceTowerImg from "@/assets/images/grande-place-tower.png";
import imperiumTowerImg from "@/assets/images/imperium-tower.png";
import titaniumTowerImg from "@/assets/images/titanium-tower.png";
import blueCostImg from "@/assets/images/blue-cost-tower.png";
import grandPlaceTowerImg from "@/assets/images/grand-place-tower.png";

export const items: Omit<GridItemType, "index">[] = [
  {
    name: "Horizonte Residence",
    imgSrc: horizonteResidenceImg,
    description: "Apartamento com 3 dormitórios sendo 1 suíte",
    neighborhood: "Tabuleiro",
    city: "Barra Velha",
    isGatedCommunity: true,
    isHighlighted: false,
    isStarring: true,
    type: "apartamento",
    stage: "inicial",
  },
  {
    name: "One Tower",
    imgSrc: oneTowerImg,
    description:
      "Cobertura com 4 dormitórios, sendo 2 suítes e vista panorâmica",
    neighborhood: "Centro",
    city: "Balneário Camboriú",
    isGatedCommunity: true,
    isHighlighted: false,
    isStarring: false,
    type: "cobertura",
    stage: "final",
  },
  {
    name: "Infinity Coast",
    imgSrc: infinityCoastImg,
    description: "Apartamento com 2 dormitórios e 1 suíte, ideal para casal",
    neighborhood: "Centro",
    city: "Balneário Camboriú",
    isGatedCommunity: true,
    isHighlighted: false,
    isStarring: false,
    type: "apartamento",
    stage: "inicial",
  },
  {
    name: "Skyline Tower",
    imgSrc: skylineTowerImg,
    description:
      "Apartamento com 3 dormitórios, sendo 2 suítes e varanda gourmet",
    neighborhood: "Tabuleiro",
    city: "Barra Velha",
    isGatedCommunity: true,
    isHighlighted: false,
    isStarring: false,
    type: "apartamento",
    stage: "final",
  },
  {
    name: "Grande Place Tower",
    imgSrc: grandePlaceTowerImg,
    description: "Studio moderno com 1 dormitório e suíte integrada",
    neighborhood: "Centro",
    city: "Balneário Camboriú",
    isGatedCommunity: true,
    isHighlighted: false,
    isStarring: false,
    type: "studio",
    stage: "inicial",
  },
  {
    name: "Imperium Tower",
    imgSrc: imperiumTowerImg,
    description:
      "Apartamento com 4 dormitórios, sendo 3 suítes e ampla sala de estar",
    neighborhood: "Itajuba",
    city: "Barra Velha",
    isGatedCommunity: true,
    isHighlighted: false,
    isStarring: false,
    type: "apartamento",
    stage: "final",
  },
  {
    name: "Titanium Tower",
    imgSrc: titaniumTowerImg,
    description: "Apartamento com 2 dormitórios, 1 suíte e cozinha americana",
    neighborhood: "Itajuba",
    city: "Barra Velha",
    isGatedCommunity: true,
    isHighlighted: false,
    isStarring: false,
    type: "apartamento",
    stage: "inicial",
  },
  {
    name: "Blue Cost Tower",
    imgSrc: blueCostImg,
    description:
      "Apartamento com 3 dormitórios, sendo 1 suíte e área de lazer completa",
    neighborhood: "Centro",
    city: "Balneário Camboriú",
    isGatedCommunity: true,
    isHighlighted: false,
    isStarring: false,
    type: "apartamento",
    stage: "final",
  },
  {
    name: "Grand Place Tower",
    imgSrc: grandPlaceTowerImg,
    description: "Apartamento com 2 dormitórios, sendo ambos suítes",
    neighborhood: "Itajuba",
    city: "Barra Velha",
    isGatedCommunity: true,
    isHighlighted: false,
    isStarring: false,
    type: "apartamento",
    stage: "inicial",
  },
];
