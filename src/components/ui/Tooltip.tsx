import {
  arrow,
  autoUpdate,
  FloatingArrow,
  FloatingPortal,
  flip,
  offset,
  type Placement,
  shift,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  useMergeRefs,
  useRole,
  useTransitionStyles,
} from "@floating-ui/react";
import { forwardRef, type HTMLProps, type ReactNode, useRef, useState } from "react";

const ARROW_SIZE = 8;
const GAP = 4;

/* ------------------------------------------------------------------ */
/*  Hook                                                               */
/* ------------------------------------------------------------------ */

interface UseTooltipOptions {
  placement?: Placement;
  openDelay?: number;
  closeDelay?: number;
}

function useTooltip({ placement = "top", openDelay = 200, closeDelay = 0 }: UseTooltipOptions = {}) {
  const [open, setOpen] = useState(false);
  const arrowRef = useRef<SVGSVGElement>(null);

  const floating = useFloating({
    open,
    onOpenChange: setOpen,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [offset(ARROW_SIZE / 2 + GAP), flip(), shift({ padding: 8 }), arrow({ element: arrowRef })],
  });

  const hover = useHover(floating.context, { move: false, delay: { open: openDelay, close: closeDelay } });
  const focus = useFocus(floating.context);
  const dismiss = useDismiss(floating.context);
  const role = useRole(floating.context, { role: "tooltip" });

  const interactions = useInteractions([hover, focus, dismiss, role]);

  return { open, arrowRef, ...floating, ...interactions };
}

/* ------------------------------------------------------------------ */
/*  Trigger                                                            */
/* ------------------------------------------------------------------ */

interface TooltipTriggerProps extends HTMLProps<HTMLElement> {
  /** Props injected by Tooltip — don't pass manually. */
  _ref?: React.Ref<HTMLElement>;
  _getReferenceProps?: (props?: Record<string, unknown>) => Record<string, unknown>;
  _setReference?: (node: HTMLElement | null) => void;
}

const TooltipTrigger = forwardRef<HTMLElement, TooltipTriggerProps>(function TooltipTrigger(
  { children, _ref, _getReferenceProps, _setReference, ...rest },
  forwardedRef,
) {
  const ref = useMergeRefs([_setReference ?? null, forwardedRef, _ref ?? null]);
  return (
    <span ref={ref} {...(_getReferenceProps?.(rest) ?? rest)} style={{ display: "inline-flex" }}>
      {children}
    </span>
  );
});

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

interface TooltipContentProps {
  children: ReactNode;
  _context?: ReturnType<typeof useFloating>["context"];
  _floatingStyles?: React.CSSProperties;
  _arrowRef?: React.RefObject<SVGSVGElement | null>;
  _setFloating?: (node: HTMLElement | null) => void;
  _getFloatingProps?: (props?: Record<string, unknown>) => Record<string, unknown>;
  _open?: boolean;
}

const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(function TooltipContent(
  { children, _context, _floatingStyles, _arrowRef, _setFloating, _getFloatingProps },
  _forwardedRef,
) {
  const { isMounted, styles: transitionStyles } = useTransitionStyles(_context!, {
    duration: 150,
    initial: { opacity: 0, transform: "scale(0.96)" },
  });

  if (!isMounted) return null;

  return (
    <FloatingPortal>
      <div ref={_setFloating} style={_floatingStyles} {...(_getFloatingProps?.() ?? {})}>
        <div
          className="z-50 max-w-xs rounded-lg bg-surface-2 px-3 py-1.5 font-sans text-text text-xs shadow-lg ring-1 ring-border"
          style={transitionStyles}
        >
          {children}
          <FloatingArrow
            ref={_arrowRef!}
            context={_context!}
            width={ARROW_SIZE}
            height={ARROW_SIZE / 2}
            className="fill-surface-2 [&>path:first-of-type]:stroke-border [&>path:last-of-type]:stroke-surface-2"
          />
        </div>
      </div>
    </FloatingPortal>
  );
});

/* ------------------------------------------------------------------ */
/*  Public Tooltip                                                     */
/* ------------------------------------------------------------------ */

interface TooltipProps {
  /** Content shown inside the tooltip. */
  content: ReactNode;
  /** The trigger element(s). */
  children: ReactNode;
  /** Preferred placement. @default "top" */
  placement?: Placement;
  /** Delay in ms before showing. @default 200 */
  openDelay?: number;
  /** Delay in ms before hiding. @default 0 */
  closeDelay?: number;
}

export function Tooltip({ content, children, placement = "top", openDelay = 200, closeDelay = 0 }: TooltipProps) {
  const { open, arrowRef, refs, floatingStyles, context, getReferenceProps, getFloatingProps } = useTooltip({
    placement,
    openDelay,
    closeDelay,
  });

  return (
    <>
      <TooltipTrigger
        _setReference={refs.setReference}
        _getReferenceProps={getReferenceProps as TooltipTriggerProps["_getReferenceProps"]}
      >
        {children}
      </TooltipTrigger>
      <TooltipContent
        _open={open}
        _context={context}
        _floatingStyles={floatingStyles}
        _arrowRef={arrowRef}
        _setFloating={refs.setFloating}
        _getFloatingProps={getFloatingProps as TooltipContentProps["_getFloatingProps"]}
      >
        {content}
      </TooltipContent>
    </>
  );
}
