"use client";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Grid } from "@/components/pages/home/GridSection/Grid";
import { Button } from "@/components/ui/Button/Button";
import { FilterPanel } from "@/components/ui/Filter/FilterPanel";
import { FilterTrigger } from "@/components/ui/Filter/FilterTrigger";
import { Select, SelectItemType } from "@/components/ui/Select";

import CloseIcon from "@/icons/close.svg";

import { cn } from "@/utils/ui";
import { motion } from "motion/react";
import { shuffle } from "@/utils/array";
import { toCapitalize } from "@/utils/string";
import { getObjectUniqueValuesByProperty } from "@/utils/object";

import { items } from "./data";

import type { GridItemType } from "./GridItem";

export const GridSection = () => {
  const [gridItems, setGridItems] = useState(items);
  const [gridCount, setGridCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<
    { filter: "stage" | "type" | "city"; value: string }[]
  >([]);

  const filteredItems = useMemo(
    () =>
      gridItems.filter((item) => {
        if (filters.length === 0) return true;

        return filters.every(({ filter, value }) => {
          return item[filter] === value;
        });
      }),
    [filters, gridItems],
  );

  const hasItems = filteredItems.length > 0;

  useEffect(() => {
    if (!gridCount) return;
    const randomItems = shuffle([...filteredItems.slice(0, 9)]);
    setGridItems(
      (prev) =>
        [...prev, ...randomItems.flat()] as Omit<GridItemType, "index">[],
    );
    // NOTE: Intentionally omitting `filteredItems` from the dependency array.
    // We rely on its value from the previous render to avoid triggering this effect unnecessarily.
    // Including it would cause an infinite loop due to how it's derived from `gridItems`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gridCount]);

  const handleFilter = useCallback(
    ({ id, value }: Partial<SelectItemType>) => {
      if (!id && !value) return;
      if (id && !value) {
        setFilters([]);
        return;
      }
      if (!id || !value) return;

      const hasFilter = filters.some((f) => f.filter === id);

      if (hasFilter) {
        setFilters([
          ...filters.filter((f) => f.filter !== id),
          { filter: id as "stage" | "type" | "city", value },
        ]);
        return;
      }

      setFilters([
        ...filters,
        { filter: id as "stage" | "type" | "city", value },
      ]);
    },
    [filters, setFilters],
  );

  const handleShowMore = useCallback(async () => {
    setIsLoading(true);

    // Just a fake async operation
    await new Promise((res) =>
      setTimeout(() => {
        setIsLoading(false);
        setGridCount(gridCount + 1);
        res(undefined);
      }, 650),
    );
  }, [setIsLoading, setGridCount, gridCount]);

  return (
    <section className="relative px-6 py-16  flex flex-col items-center max-w-7xl md:mx-auto">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between md:w-full">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ amount: 1, once: true }}
          className="text-primary-900 font-light text-[32px] md:text-[48px] md:leading-[100%] leading-[120%] text-balance mb-6 md:mb-0"
        >
          Confira todos os{" "}
          <motion.strong
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ amount: 1, once: true }}
            className="font-medium text-secondary-500 md:block"
          >
            empreendimentos da Liva
          </motion.strong>
        </motion.h2>
        <FilterTrigger id="home-grid" className="w-full md:max-w-[174px]" />
      </div>
      <FilterPanel
        id="home-grid"
        className="mt-6 md:mt-12 flex flex-col gap-4 md:flex-row md:justify-stretch md:w-full md:[&>div]:w-full"
      >
        <Select
          filterId="stage"
          placeholder={"Estágio do empreendimento"}
          onChangeAction={handleFilter}
          items={
            getObjectUniqueValuesByProperty(
              items as unknown as Record<string, PropertyKey>[],
              "stage",
            ).map((item) => ({
              label: toCapitalize(item as string),
              value: item,
            })) as SelectItemType[]
          }
        />
        <Select
          filterId="city"
          placeholder={"Localização"}
          onChangeAction={handleFilter}
          items={
            getObjectUniqueValuesByProperty(
              items as unknown as Record<string, PropertyKey>[],
              "city",
            ).map((item) => ({
              label: toCapitalize(item as string),
              value: item,
            })) as SelectItemType[]
          }
        />
        <Select
          filterId="type"
          placeholder={"Tipo de imóvel"}
          onChangeAction={handleFilter}
          items={
            getObjectUniqueValuesByProperty(
              items as unknown as Record<string, PropertyKey>[],
              "type",
            ).map((item) => ({
              label: toCapitalize(item as string),
              value: item,
            })) as SelectItemType[]
          }
        />
      </FilterPanel>
      <div className="mt-16 flex flex-col items-center">
        <div
          className={cn([
            "flex flex-col md:gap-[30px] transition-all duration-300 overflow-hidden",
          ])}
        >
          {hasItems ? (
            <Grid items={[...(filteredItems as GridItemType[])]} />
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="rounded-full aspect-square border-4 border-black/10 p-4">
                <CloseIcon className="size-16 text-black/10" />
              </div>
              <p className="text-black/60">
                Nenhum empreendimento encontrado com base nos filtros
              </p>
            </div>
          )}
        </div>
        <Button
          className={cn([
            "mx-auto mt-[80px]",
            isLoading && "opacity-50 pointer-events-none cursor-not-allowed",
          ])}
          onClick={handleShowMore}
        >
          {isLoading ? "Carregando..." : "Carregar mais"}
        </Button>
      </div>
    </section>
  );
};
