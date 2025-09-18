import { GridItem } from "./GridItem";
import { cn } from "@/utils/ui";
import type { GridItemType } from "./GridItem";
export const Grid = ({
  className,
  items,
}: {
  className?: string;
  items: GridItemType[];
}) => {
  return (
    <ul
      className={cn([
        "transition-all duration-200 grid-flow-row",
        "md:max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-[30px]",
        className,
      ])}
    >
      {" "}
      {items.map(
        (
          { name, imgSrc, description, city, neighborhood, isGatedCommunity },
          index,
        ) => (
          <GridItem
            index={index}
            key={name + index}
            name={name}
            city={city}
            imgSrc={imgSrc}
            description={description}
            neighborhood={neighborhood}
            isGatedCommunity={isGatedCommunity}
            isHighlighted={index % 9 === 0}
            isStarring={index === 0}
          />
        ),
      )}{" "}
    </ul>
  );
};
