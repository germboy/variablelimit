declare module "@enact/ui/FloatingLayer" {
  import type { ComponentType, MouseEventHandler, ReactNode } from "react";
  import { Component } from "react";

  export interface FloatingLayerProps {
    children?: ReactNode;
    className?: string;
    floatLayerClassName?: string;
    floatLayerId?: string;
    noAutoDismiss?: boolean;
    onClick?: MouseEventHandler<HTMLElement>;
    onClose?: (...args: unknown[]) => void;
    onDismiss?: (...args: unknown[]) => void;
    onOpen?: (...args: unknown[]) => void;
    open?: boolean;
    scrimType?: "transparent" | "translucent" | "none";
  }

  export class FloatingLayerBase extends Component<FloatingLayerProps> {}
  export class FloatingLayer extends Component<FloatingLayerProps> {}

  export function FloatingLayerDecorator<P>(
    Wrapped: ComponentType<P>,
  ): ComponentType<P>;

  const FloatingLayerDefault: typeof FloatingLayer;
  export default FloatingLayerDefault;
}
