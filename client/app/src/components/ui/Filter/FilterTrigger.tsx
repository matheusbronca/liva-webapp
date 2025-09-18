"use client";

import { useCallback } from "react";
import { cn } from "@/utils/ui";
import FilterIcon from "@/icons/filter.svg";
import CloseIcon from "@/icons/close.svg";

import { useFilterStore } from "./store";

interface FilterTriggerProps {
  id: string;
  label?: string;
  className?: string;
}

export const FilterTrigger = ({
  id,
  label = "FILTROS",
  className,
}: FilterTriggerProps) => {
  const isOpen = useFilterStore((state) => state.isOpen.get(id) || false);
  const toggleFilter = useFilterStore((state) => state.toggleFilter);

  const handleClick = useCallback(() => {
    toggleFilter(id);
  }, [id, toggleFilter]);

  return (
    <button
      data-filter-trigger
      aria-expanded={isOpen}
      aria-controls={`filter-panel-${id}`}
      aria-label={isOpen ? "Fechar filtros" : "Abrir filtros"}
      onClick={handleClick}
      className={cn([
        "transition-colors duration-150",
        "p-3 min-w-[174px] bg-black border-2 rounded-sm border-black text-white font-medium flex items-center justify-center gap-2 hover:bg-black/90 cursor-pointer",
        isOpen && "text-black bg-white hover:bg-black/2",
        className,
      ])}
    >
      {isOpen ? (
        <CloseIcon className="size-[18px]" />
      ) : (
        <FilterIcon className="size-[18px]" />
      )}
      {label}
    </button>
  );
};
