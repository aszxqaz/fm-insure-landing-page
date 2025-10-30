import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import clsx from "clsx";
import { useEffect, type PropsWithChildren } from "react";

type MobileMenuProps = {
  rootClass?: string;
  open?: React.ReactNode;
  buttonClass?: string;
  openClass?: string;
  panelClass?: string;
  close?: React.ReactNode;
  closeClass?: string;
};

export default function MobileMenu({
  rootClass,
  open,
  buttonClass,
  openClass,
  panelClass,
  close,
  closeClass,
  children,
}: PropsWithChildren<MobileMenuProps>) {
  return (
    <Popover as="div" className={clsx(rootClass)}>
      {({ open: isOpen }) => {
        useEffect(() => {
          document.documentElement.style.overflow = isOpen ? "hidden" : "";
        }, [isOpen]);

        return (
          <>
            <PopoverButton
              aria-expanded={isOpen}
              className={clsx(buttonClass, isOpen ? openClass : closeClass)}
            >
              {isOpen && close ? close : open}
            </PopoverButton>
            <PopoverPanel className={clsx(panelClass)}>{children}</PopoverPanel>
          </>
        );
      }}
    </Popover>
  );
}
