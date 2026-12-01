import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { WindowCard } from './window-card';

/** jsdom has no modal dialogs and no pointer capture; these stand in for the browser */
beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
  Element.prototype.setPointerCapture = vi.fn();
  Element.prototype.hasPointerCapture = vi.fn(() => true);
  Element.prototype.releasePointerCapture = vi.fn();
  // jsdom lays nothing out (every box is 0x0 at the origin); give the pop-up a place on its 1024x768 screen
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(
    DOMRect.fromRect({ x: 200, y: 100, width: 400, height: 300 })
  );
});

const setup = () => {
  const user = userEvent.setup();
  render(
    <WindowCard
      name="Field notes"
      caption="Notebook · 2026"
      testId={{ name: 'Notes', page: 'Test' }}
    >
      <p>Observed two herons.</p>
    </WindowCard>
  );

  return { user };
};

describe('WindowCard', () => {
  it('starts open, with its caption and its content', () => {
    setup();

    expect(screen.getByText('Notebook · 2026')).toBeInTheDocument();
    expect(screen.getByText('Observed two herons.')).toBeVisible();
    expect(screen.getByTestId('btnMinimizeNotes_Test')).toHaveAttribute('aria-expanded', 'true');
  });

  it('minimises to its title bar, shows its name there, and restores', async () => {
    const { user } = setup();
    const minimize = screen.getByTestId('btnMinimizeNotes_Test');

    await user.click(minimize);

    expect(screen.getByText('Observed two herons.')).not.toBeVisible();
    expect(minimize).toHaveAttribute('aria-expanded', 'false');
    expect(minimize).toHaveAccessibleName('Restore Field notes');
    expect(screen.getByText('Field notes')).toBeVisible();

    await user.click(minimize);

    expect(screen.getByText('Observed two herons.')).toBeVisible();
    expect(minimize).toHaveAccessibleName('Minimise Field notes');
  });

  it('closes into a placeholder that can reopen it, and moves focus along', async () => {
    const { user } = setup();

    await user.click(screen.getByTestId('btnCloseNotes_Test'));

    expect(screen.queryByText('Observed two herons.')).not.toBeInTheDocument();
    const reopen = screen.getByTestId('btnReopenNotes_Test');
    expect(reopen).toHaveAccessibleName('Reopen Field notes');
    expect(reopen).toHaveFocus();

    await user.click(reopen);

    expect(screen.getByText('Observed two herons.')).toBeVisible();
    expect(screen.getByTestId('btnCloseNotes_Test')).toHaveFocus();
  });

  it('opens the content in a pop-up window and puts it back', async () => {
    const { user } = setup();
    const dialog = screen.getByTestId('dlgNotes_Test');
    expect(within(dialog).queryByText('Observed two herons.')).not.toBeInTheDocument();

    await user.click(screen.getByTestId('btnMaximizeNotes_Test'));

    expect(dialog).toHaveAttribute('open');
    expect(dialog).toHaveAccessibleName('Field notes');
    expect(screen.getByTestId('btnRestoreNotes_Test')).toHaveFocus();
    expect(within(dialog).getByText('Observed two herons.')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('btnRestoreNotes_Test'));

    expect(dialog).not.toHaveAttribute('open');
    expect(within(dialog).queryByText('Observed two herons.')).not.toBeInTheDocument();
  });

  it('closes the pop-up from its close button and from the backdrop', async () => {
    const { user } = setup();
    const dialog = screen.getByTestId('dlgNotes_Test');

    await user.click(screen.getByTestId('btnMaximizeNotes_Test'));
    fireEvent.click(screen.getByTestId('btnPopUpCloseNotes_Test'));
    expect(dialog).not.toHaveAttribute('open');

    await user.click(screen.getByTestId('btnMaximizeNotes_Test'));
    fireEvent.click(screen.getByTestId('btnPopUpBackdropNotes_Test'));
    expect(dialog).not.toHaveAttribute('open');
  });

  it('lets the pop-up be dragged by its title bar and centres it again on double-click', async () => {
    const { user } = setup();
    await user.click(screen.getByTestId('btnMaximizeNotes_Test'));
    const dialog = screen.getByTestId('dlgNotes_Test');
    const titleBar = within(dialog).getByText('Field notes').closest('div');
    const popUp = titleBar?.parentElement;
    if (!titleBar || !popUp) throw new Error('The pop-up has no title bar');

    fireEvent.pointerDown(titleBar, { button: 0, clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(titleBar, { clientX: 140, clientY: 130, pointerId: 1 });
    fireEvent.pointerUp(titleBar, { clientX: 140, clientY: 130, pointerId: 1 });

    expect(popUp).toHaveStyle({ transform: 'translate(40px, 30px)' });

    fireEvent.doubleClick(titleBar);

    expect(popUp).toHaveStyle({ transform: 'translate(0px, 0px)' });
  });

  it('keeps a strip of a dragged pop-up on screen, so it can be grabbed again', async () => {
    const { user } = setup();
    await user.click(screen.getByTestId('btnMaximizeNotes_Test'));
    const titleBar = within(screen.getByTestId('dlgNotes_Test'))
      .getByText('Field notes')
      .closest('div');
    const popUp = titleBar?.parentElement;
    if (!titleBar || !popUp) throw new Error('The pop-up has no title bar');

    fireEvent.pointerDown(titleBar, { button: 0, clientX: 300, clientY: 110, pointerId: 1 });
    fireEvent.pointerMove(titleBar, { clientX: -5000, clientY: -5000, pointerId: 1 });

    // The window is 400 wide at x 200: 160px of it stay visible on the left, and its bar stays below the top
    expect(popUp).toHaveStyle({ transform: 'translate(-440px, -100px)' });
  });

  it('ignores a second pointer while one is dragging', async () => {
    const { user } = setup();
    await user.click(screen.getByTestId('btnMaximizeNotes_Test'));
    const titleBar = within(screen.getByTestId('dlgNotes_Test'))
      .getByText('Field notes')
      .closest('div');
    const popUp = titleBar?.parentElement;
    if (!titleBar || !popUp) throw new Error('The pop-up has no title bar');

    fireEvent.pointerDown(titleBar, { button: 0, clientX: 300, clientY: 110, pointerId: 1 });
    fireEvent.pointerDown(titleBar, { button: 0, clientX: 500, clientY: 110, pointerId: 2 });
    fireEvent.pointerMove(titleBar, { clientX: 520, clientY: 150, pointerId: 2 });
    expect(popUp).toHaveStyle({ transform: 'translate(0px, 0px)' });

    fireEvent.pointerMove(titleBar, { clientX: 310, clientY: 120, pointerId: 1 });
    expect(popUp).toHaveStyle({ transform: 'translate(10px, 10px)' });
  });

  it('ignores the second click of a double-click that lands on the backdrop', async () => {
    const { user } = setup();
    await user.click(screen.getByTestId('btnMaximizeNotes_Test'));
    const dialog = screen.getByTestId('dlgNotes_Test');

    fireEvent.click(screen.getByTestId('btnPopUpBackdropNotes_Test'), { detail: 2 });

    expect(dialog).toHaveAttribute('open');
  });

  it('does not start a drag from one of the title-bar buttons', async () => {
    const { user } = setup();
    await user.click(screen.getByTestId('btnMaximizeNotes_Test'));
    const restore = screen.getByTestId('btnRestoreNotes_Test');
    const popUp = restore.closest('div')?.parentElement?.parentElement;
    if (!popUp) throw new Error('The pop-up was not found');

    fireEvent.pointerDown(restore, { button: 0, clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(restore, { clientX: 160, clientY: 160, pointerId: 1 });

    expect(popUp).toHaveStyle({ transform: 'translate(0px, 0px)' });
  });
});
