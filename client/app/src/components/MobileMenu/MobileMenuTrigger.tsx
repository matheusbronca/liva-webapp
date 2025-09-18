"use client";

import MenuIcon from "@/icons/menu.svg";
import CloseIcon from "@/icons/close.svg";
import { Button } from "@/components/ui/Button/Button";
import { useMenuStore } from "@/components/MobileMenu/store";

export const MobileMenuTrigger = () => {
  const { isOpen, closeMenu, openMenu } = useMenuStore();

  return (
    <Button
      className="md:hidden border-none bg-transparent"
      onClick={() => (isOpen ? closeMenu() : openMenu())}
    >
      {isOpen ? (
        <CloseIcon className="size-4" />
      ) : (
        <MenuIcon className="size-4" />
      )}
    </Button>
  );
};
