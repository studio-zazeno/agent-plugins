"use client";

import "./weniger.css";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Check } from "lucide-react";
import type * as React from "react";

type WithClassName<P> = Omit<P, "className"> & { className?: string };

/** A button that opens a short list of actions or links. Opens on a press or the keyboard, never on hover. */
export function Menu(props: MenuPrimitive.Root.Props): React.ReactElement {
  return <MenuPrimitive.Root {...props} />;
}

/** The button that opens the menu. Its name says what is in it; an icon-only trigger needs an `aria-label`. */
export function MenuTrigger(props: Omit<MenuPrimitive.Trigger.Props, "openOnHover">): React.ReactElement {
  return <MenuPrimitive.Trigger data-slot="weniger-menu-trigger" {...props} />;
}

export interface MenuPopupProps extends WithClassName<MenuPrimitive.Popup.Props> {
  /** Which side of the trigger it opens on. Default below. It flips when there is no room. */
  side?: MenuPrimitive.Positioner.Props["side"];
  /** How it lines up with the trigger. Default at its start. */
  align?: MenuPrimitive.Positioner.Props["align"];
  /** The gap between the trigger and the list, in px. Default none. */
  sideOffset?: MenuPrimitive.Positioner.Props["sideOffset"];
}

/** The list, in a portal, placed against its trigger. */
export function MenuPopup({
  className,
  side = "bottom",
  align = "start",
  sideOffset,
  ...props
}: MenuPopupProps): React.ReactElement {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        data-slot="weniger-menu-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
       
      >
        <MenuPrimitive.Popup data-slot="weniger-menu-popup" className={className} {...props} />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

/** An action. Its text is its name. Disabled items stay in the list, reachable by the arrows. */
export function MenuItem({ className, ...props }: WithClassName<MenuPrimitive.Item.Props>): React.ReactElement {
  return <MenuPrimitive.Item data-slot="weniger-menu-item" className={className} {...props} />;
}

/** A link to another page: a real `<a href>`, so it opens in a new tab with a modifier key. */
export function MenuLinkItem({ className, ...props }: WithClassName<MenuPrimitive.LinkItem.Props>): React.ReactElement {
  return <MenuPrimitive.LinkItem data-slot="weniger-menu-item" className={className} {...props} />;
}

export function MenuSeparator({ className, ...props }: WithClassName<MenuPrimitive.Separator.Props>): React.ReactElement {
  return <MenuPrimitive.Separator data-slot="weniger-menu-separator" className={className} {...props} />;
}

/** A named group of items. Its label is `MenuGroupLabel`. */
export function MenuGroup({ className, ...props }: WithClassName<MenuPrimitive.Group.Props>): React.ReactElement {
  return <MenuPrimitive.Group data-slot="weniger-menu-group" className={className} {...props} />;
}

export function MenuGroupLabel({ className, ...props }: WithClassName<MenuPrimitive.GroupLabel.Props>): React.ReactElement {
  return <MenuPrimitive.GroupLabel data-slot="weniger-menu-group-label" className={className} {...props} />;
}

/**
 * A set of items of which one is chosen, such as the order of a list. Controlled: `value` and `onValueChange`. Name it:
 * `aria-label`, or a `MenuGroupLabel` inside it.
 */
export function MenuRadioGroup({ className, ...props }: WithClassName<MenuPrimitive.RadioGroup.Props>): React.ReactElement {
  return <MenuPrimitive.RadioGroup data-slot="weniger-menu-radio-group" className={className} {...props} />;
}

export interface MenuRadioItemProps extends WithClassName<MenuPrimitive.RadioItem.Props> {
  /** The mark of the chosen one. Hidden from screen readers, which read the state from the item. */
  indicator?: React.ReactNode;
}

/** One choice in a `MenuRadioGroup`. Choosing it closes the menu, as a select does; its text is its name. */
export function MenuRadioItem({
  className,
  children,
  indicator = <Check />,
  closeOnClick = true,
  ...props
}: MenuRadioItemProps): React.ReactElement {
  return (
    <MenuPrimitive.RadioItem
      data-slot="weniger-menu-radio-item"
      closeOnClick={closeOnClick}
      className={className}
      {...props}
    >
      {children}
      <MenuPrimitive.RadioItemIndicator data-slot="weniger-menu-radio-indicator">
        <span aria-hidden="true">{indicator}</span>
      </MenuPrimitive.RadioItemIndicator>
    </MenuPrimitive.RadioItem>
  );
}
