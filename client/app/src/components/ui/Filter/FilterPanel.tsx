"use client";
import { useFilterStore } from "./store";
import { cn } from "@/utils/ui";

import type { FC, PropsWithChildren } from "react";

interface FilterPanelProps extends PropsWithChildren {
  id: string;
  className?: string;
}

export const FilterPanel: FC<FilterPanelProps> = ({
  id,
  children,
  className,
}) => {
  const isOpen = useFilterStore((state) => state.isOpen.get(id) || false);

  return (
    <div
      id={`filter-panel-${id}`}
      className={cn([
        "transition-all duration-200",
        !isOpen && "h-0 pointer-events-none opacity-0 !mt-0",
        isOpen && "md:h-[52px] h-[188.3px]",
        className,
      ])}
      data-filter-panel
      role="region"
      aria-label="Opções do filtro"
    >
      {children}
    </div>
  );
};
