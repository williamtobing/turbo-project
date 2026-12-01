'use client';

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import { flushSync } from 'react-dom';

import { Icon } from '~/components/icons/icon';
import { dragMove2Line, folder5Fill } from '~/components/icons/paths';
import { neuBoxVariants } from '~/components/ui/neu-box-variants';
import { WindowControls } from '~/components/ui/window-controls';

type WindowCardProps = {
  /** What the window holds, for its controls and its pop-up: "Internal tools platform" */
  name: string;
  /** Small text on the left of the title bar. While minimised the name is shown there instead. */
  caption?: string;
  /** For `data-testid`s: `btnMinimize<name>_<page>`, `dlg<name>_<page>` and so on */
  testId: { name: string; page: string };
  /** The window's content. It is rendered on the server and shown again inside the pop-up. */
  children: ReactNode;
  className?: string;
};

type Status = 'open' | 'minimized' | 'closed';
type Offset = { x: number; y: number };
type Drag = {
  pointerId: number;
  pointerX: number;
  pointerY: number;
  offset: Offset;
  rect: DOMRect;
};

const CENTERED: Offset = { x: 0, y: 0 };

/** How much of a dragged window has to stay on screen, so it can always be grabbed again */
const KEEP_VISIBLE = 64;

/**
 * The same on the left edge, where what stays on screen is the right end of the title bar: its
 * buttons (about 92px) plus enough bare bar beside them to take hold of
 */
const KEEP_VISIBLE_LEFT = 160;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Capturing the pointer keeps a drag going when the pointer leaves the title bar. The browser
 * refuses for a pointer that is no longer down; the drag then just ends at the edge of the bar.
 */
const capturePointer = (element: Element, pointerId: number) => {
  try {
    element.setPointerCapture(pointerId);
  } catch {
    // Nothing to undo: the drag works without capture, only less smoothly
  }
};

/**
 * A card drawn as a desktop window whose three title-bar buttons work:
 *
 * - minimise folds the card down to its title bar, and unfolds it again;
 * - maximise opens the content in a pop-up window that can be dragged around by its title bar
 *   (double-click the bar to centre it again);
 * - close puts the card away and leaves a "Reopen" button in its place.
 *
 * Everything is optional play: the card starts open with its content in the page, and nothing can
 * only be reached by dragging. The pop-up is a native modal `<dialog>`, so it traps focus, closes
 * on Escape and gives focus back to the button that opened it.
 */
export const WindowCard = ({ name, caption, testId, children, className }: WindowCardProps) => {
  const [status, setStatus] = useState<Status>('open');
  const [isPoppedOut, setIsPoppedOut] = useState(false);
  const [offset, setOffset] = useState<Offset>(CENTERED);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reopenButtonRef = useRef<HTMLButtonElement>(null);
  const restoreButtonRef = useRef<HTMLButtonElement>(null);
  const previousStatusRef = useRef<Status>(status);
  const dragRef = useRef<Drag | null>(null);
  const id = `${testId.name}_${testId.page}`;

  // Closing and reopening swap the element that had focus for another one: follow it
  useEffect(() => {
    const previous = previousStatusRef.current;
    previousStatusRef.current = status;

    if (status === 'closed') reopenButtonRef.current?.focus();
    else if (previous === 'closed') closeButtonRef.current?.focus();
  }, [status]);

  // A dragged window is placed for the screen size it was dragged on: centre it when that changes
  useEffect(() => {
    if (!isPoppedOut) return undefined;

    const recentre = () => setOffset(CENTERED);
    window.addEventListener('resize', recentre);
    return () => window.removeEventListener('resize', recentre);
  }, [isPoppedOut]);

  const popOut = () => {
    // Render the pop-up's content first, so the dialog opens with its first button focused
    flushSync(() => setIsPoppedOut(true));
    dialogRef.current?.showModal();
    restoreButtonRef.current?.focus();
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    // Only the bar itself drags; its buttons keep working as buttons
    if (event.button !== 0 || (event.target instanceof Element && event.target.closest('button'))) {
      return;
    }

    const windowElement = event.currentTarget.parentElement;
    if (!windowElement) return;

    // One pointer drags at a time: a second finger on the bar must not take the window over
    if (dragRef.current) return;

    dragRef.current = {
      pointerId: event.pointerId,
      pointerX: event.clientX,
      pointerY: event.clientY,
      offset,
      rect: windowElement.getBoundingClientRect(),
    };
    capturePointer(event.currentTarget, event.pointerId);
  };

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragRef.current;
    if (start?.pointerId !== event.pointerId) return;

    const deltaX = clamp(
      event.clientX - start.pointerX,
      KEEP_VISIBLE_LEFT - start.rect.right,
      window.innerWidth - KEEP_VISIBLE - start.rect.left
    );
    const deltaY = clamp(
      event.clientY - start.pointerY,
      -start.rect.top,
      window.innerHeight - KEEP_VISIBLE - start.rect.top
    );
    setOffset({ x: start.offset.x + deltaX, y: start.offset.y + deltaY });
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;

    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const popUp = (
    <dialog
      ref={dialogRef}
      aria-label={name}
      // Fires for the buttons, the backdrop and Escape alike
      onClose={() => {
        // A pop-up closed in the middle of a drag never sees the pointer lift
        dragRef.current = null;
        setIsPoppedOut(false);
        setOffset(CENTERED);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none items-center justify-center overflow-clip bg-transparent p-4 text-bunker backdrop:bg-bunker/60 open:flex"
      data-testid={`dlg${id}`}
    >
      {isPoppedOut && (
        <>
          <div
            style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
            className={cx(
              neuBoxVariants({ size: 'xl' }),
              // The window itself scrolls, with its title bar stuck to the top, so the keyboard can scroll it
              'relative z-10 flex max-h-full w-full max-w-2xl flex-col overflow-y-auto motion-safe:animate-window-pop'
            )}
          >
            <div
              className="sticky top-0 z-10 flex cursor-grab touch-none items-center justify-between gap-2 bg-portage p-1 pl-2 select-none active:cursor-grabbing"
              onPointerDown={startDrag}
              onPointerMove={drag}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onDoubleClick={() => setOffset(CENTERED)}
            >
              <p className="flex min-w-0 items-center gap-1.5 text-sm font-bold">
                <Icon path={dragMove2Line} className="size-4" />
                <span className="truncate">{name}</span>
              </p>
              <WindowControls
                size="md"
                maximize={{
                  restore: true,
                  label: 'Put back in the page',
                  testId: `btnRestore${id}`,
                  onClick: () => dialogRef.current?.close(),
                  ref: restoreButtonRef,
                }}
                close={{
                  label: 'Close pop-up',
                  testId: `btnPopUpClose${id}`,
                  onClick: () => dialogRef.current?.close(),
                }}
              />
            </div>

            <div className="shrink-0 bg-chalky p-5">{children}</div>
          </div>

          {/* After the window in the markup, so the window's own buttons come first; under it on screen */}
          <button
            type="button"
            tabIndex={-1}
            aria-hidden
            className="absolute inset-0 cursor-default"
            // The second click of a double-click on the maximise button lands here: ignore it
            onClick={(event) => {
              if (event.detail <= 1) dialogRef.current?.close();
            }}
            data-testid={`btnPopUpBackdrop${id}`}
          />
        </>
      )}
    </dialog>
  );

  if (status === 'closed') {
    return (
      <div
        className={cx(
          'flex min-h-12 items-center justify-between gap-2 rounded-md border-[3.5px] border-dashed border-bunker/50 p-2',
          className
        )}
      >
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-semibold">
          <Icon path={folder5Fill} className="text-bright-gray" />
          <span className="truncate">{name}</span>
        </p>
        <button
          ref={reopenButtonRef}
          type="button"
          className={cx(
            neuBoxVariants({ size: 'sm', tone: 'white' }),
            'shrink-0 cursor-pointer px-2 py-0.5 text-sm font-semibold hover:bg-chalky'
          )}
          onClick={() => setStatus('open')}
          data-testid={`btnReopen${id}`}
        >
          Reopen <span className="sr-only">{name}</span>
        </button>
      </div>
    );
  }

  const isMinimized = status === 'minimized';

  return (
    <>
      <div
        className={cx(
          neuBoxVariants({ size: 'xl' }),
          'flex flex-col',
          // A minimised card is only its title bar, however tall its grid row is
          !isMinimized && 'h-full',
          className
        )}
      >
        <div className="flex items-center justify-between gap-2 p-1 pl-2">
          <p className="min-w-0 truncate text-xs font-bold tracking-wide uppercase">
            {isMinimized ? name : caption}
          </p>
          <WindowControls
            minimize={{
              label: isMinimized ? `Restore ${name}` : `Minimise ${name}`,
              testId: `btnMinimize${id}`,
              expanded: !isMinimized,
              onClick: () => setStatus(isMinimized ? 'open' : 'minimized'),
            }}
            maximize={{
              label: `Open ${name} in a pop-up window`,
              testId: `btnMaximize${id}`,
              onClick: popOut,
            }}
            close={{
              label: `Close ${name}`,
              testId: `btnClose${id}`,
              onClick: () => setStatus('closed'),
              ref: closeButtonRef,
            }}
          />
        </div>

        <div hidden={isMinimized} className="flex-1 bg-chalky p-3.5">
          {children}
        </div>
      </div>

      {popUp}
    </>
  );
};
