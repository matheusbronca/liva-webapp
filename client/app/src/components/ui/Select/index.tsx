"use client";
import { cn } from "@/utils/ui";
import { FC, useCallback, useState, useEffect, useRef } from "react";
import ChevronDown from "@/icons/chevron-down.svg";
import CloseIcon from "@/icons/close.svg";

export type SelectItemType = {
  id: string;
  label: string;
  value: string;
};

export const Select: FC<{
  onChangeAction?: (state: {
    id?: string;
    value?: string;
    label?: string;
  }) => void;

  placeholder?: string;
  items: SelectItemType[];
  filterId: string;
}> = ({ filterId, items, placeholder, onChangeAction }) => {
  const selectRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | undefined>(
    undefined,
  );
  const [selectedLabel, setSelectedLabel] = useState<string | undefined>(
    undefined,
  );
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  const handleReset = () => {
    setSelectedItem(undefined);
    setSelectedLabel(undefined);
    onChangeAction?.({
      label: undefined,
      value: undefined,
      id: filterId,
    });
  };

  const handleSelect = useCallback(
    (
      e:
        | React.MouseEvent<HTMLButtonElement>
        | React.KeyboardEvent<HTMLButtonElement>,
    ) => {
      const curr = e.currentTarget;
      if (!curr) return;
      const value = curr.dataset.value;
      const label = curr.textContent;

      setSelectedItem(value);
      setSelectedLabel(label);

      onChangeAction?.({
        label,
        value,
        id: filterId,
      });

      setIsOpen(false);
    },
    [onChangeAction, filterId],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        setIsOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setFocusedIndex((prev) => (prev + 1) % items.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFocusedIndex((prev) => (prev - 1 + items.length) % items.length);
      } else if (e.key === "Enter" && focusedIndex >= 0) {
        const value = items[focusedIndex].value;
        setSelectedItem(value);
        onChangeAction?.({ value, label: items[focusedIndex].label });
        setIsOpen(false);
      }
    },
    [isOpen, focusedIndex, items, onChangeAction],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const currentTarget = e.target as HTMLElement;
      if (!currentTarget) return;
      if (selectRef.current?.contains(currentTarget)) return;

      setIsOpen(false);
    };

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [isOpen]);

  return (
    <div
      ref={selectRef}
      data-select-wrapper
      className={cn(["flex flex-col w-[370px] relative"])}
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      aria-controls="select-list"
      aria-activedescendant={selectedItem}
    >
      <button
        className="flex items-center gap-2 justify-between text-base font-medium cursor-pointer w-full text-left border-2 border-black rounded-sm px-6 py-[14.5px] leading-[120%] bg-white hover:bg-gray-100/50"
        data-select-trigger
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Abrir seletor"
      >
        <span>{selectedLabel ?? placeholder ?? "Selecione"}</span>
        <ChevronDown
          className={cn([
            "size-3 transition-transform duration-150",
            isOpen && "-rotate-180",
          ])}
        />
      </button>

      {isOpen && (
        <ul
          id="select-list"
          role="listbox"
          data-select-list
          className="flex flex-col gap-[4px] absolute top-[110%] w-full z-10  rounded-md  "
        >
          {selectedItem !== undefined && (
            <li
              data-select-list-item
              id={filterId + "-reset"}
              className={cn([
                "bg-gray-100 hover:bg-gray-300 hover:text-black rounded-sm cursor-pointer transition-colors duration-150",
              ])}
            >
              <button
                className="w-full text-left cursor-pointer font-medium py-3 px-4 flex items-center gap-2"
                data-select-item-button
                onClick={handleReset}
                tabIndex={0}
              >
                <CloseIcon className="size-3" />
                Resetar filtro
              </button>
            </li>
          )}
          {items.map((item, index) => (
            <li
              data-select-list-item
              key={item.value}
              role="option"
              aria-selected={selectedItem === item.value}
              id={item.value}
              className={cn([
                "bg-gray-100 hover:bg-gray-300 hover:text-black rounded-sm cursor-pointer transition-colors duration-150",
                selectedItem === item.value && "bg-black text-white",
                focusedIndex === index && "outline-2 outline-blue-500",
              ])}
            >
              <button
                className="w-full text-left cursor-pointer font-medium py-3 px-4"
                data-select-item-button
                data-value={item.value}
                onClick={handleSelect}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSelect(e);
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
