/**
 * The block over the screen (D-499, D-40, D-503).
 */
import type { ReactNode, RefObject } from "react";

export const PHONE_BELOW = 1280;

export type Place = { left: number; top: number };

export type PlaceInput = {
  anchor: { left: number; top: number; bottom: number };
  size: { width: number; height: number };
  area: { width: number; height: number };
  scroll: { x: number; y: number };
};

export type OverScreenProps = {
  opener: RefObject<HTMLElement | null>;
  label: string;
  onClose: () => void;
  place?: "beside-anchor" | "middle";
  sheetOnPhone?: boolean;
  closeButton?: boolean;
  takesFocus?: boolean;
  className?: string;
  children?: ReactNode;
};

export function phoneLayout(): boolean {
  return false;
}

export function windowPlace(input: PlaceInput): Place {
  return { left: input.scroll.x, top: input.scroll.y };
}

export function OverScreen(props: OverScreenProps) {
  return props.children === undefined ? null : null;
}
