import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import App from "../App";

// Mock LocalStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();
Object.defineProperty(window, "localStorage", { value: localStorageMock });

describe("Pixel Logic - Component & View Integration", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.clearAllMocks();
  });

  it("renders the main app dashboard and lists level packs", () => {
    render(<App />);

    // Check header brand
    expect(screen.getByText("Pixel Logic")).toBeInTheDocument();
    expect(screen.getByText("Reveal • Reason • Rest")).toBeInTheDocument();

    // Check level picker sections
    expect(screen.getByText("First Signals")).toBeInTheDocument();
    expect(screen.getByText("Pattern Sense")).toBeInTheDocument();
    expect(screen.getByText("Quiet Detail")).toBeInTheDocument();

    // Level 1 should be unlocked, Level 2 should be locked
    const level1Btn = screen.getByRole("button", { name: /Level 1: Leaf/i });
    expect(level1Btn).toBeInTheDocument();
    expect(level1Btn).not.toBeDisabled();

    const level2Btn = screen.getByRole("button", { name: /Level 2: Locked/i });
    expect(level2Btn).toBeInTheDocument();
    expect(level2Btn).toBeDisabled(); // Locked by default
  });

  it("opens the Help modal instructions when the help icon is clicked", () => {
    render(<App />);

    // Click help button
    const helpTrigger = screen.getByRole("button", { name: /Open game instructions/i });
    fireEvent.click(helpTrigger);

    // Help modal should display
    expect(screen.getByText("How to Play")).toBeInTheDocument();
    expect(
      screen.getByText("Use row and column numbers to reveal the hidden pattern.")
    ).toBeInTheDocument();

    // Close help modal
    const closeBtn = screen.getByRole("button", { name: /Close instructions/i });
    fireEvent.click(closeBtn);

    expect(screen.queryByText("How to Play")).not.toBeInTheDocument();
  });

  it("loads Level 1, toggles cells, handles Undo and shows Restart dialog", async () => {
    render(<App />);

    // Click Level 1 to start playing
    const level1Btn = screen.getByRole("button", { name: /Level 1: Leaf/i });
    fireEvent.click(level1Btn);

    // Should load game interface
    expect(screen.getByText(/1:\s*Leaf/i)).toBeInTheDocument();
    expect(screen.getByText("First Signals")).toBeInTheDocument();

    // Grid cell 0,0 state check (starts unknown)
    const cell00 = screen.getByRole("gridcell", { name: /Row 1 Column 1/i });
    expect(cell00).toHaveClass("unknown");

    // Click cell 0,0 with active Fill tool
    fireEvent.pointerDown(cell00, { button: 0, clientX: 10, clientY: 10 });
    // pointerUp to finish the gesture
    fireEvent.pointerUp(cell00);

    // Cell 0,0 should become filled
    expect(cell00).toHaveClass("filled");
    expect(screen.getByText("Moves").nextSibling?.textContent).toBe("1");

    // Undo button should be enabled. Click it
    const undoBtn = screen.getByRole("button", { name: /Undo last move/i });
    expect(undoBtn).not.toBeDisabled();
    fireEvent.click(undoBtn);

    // Cell should revert to unknown
    expect(cell00).toHaveClass("unknown");
    expect(screen.getByText("Moves").nextSibling?.textContent).toBe("0");
    expect(undoBtn).toBeDisabled();

    // Click restart button
    const restartBtn = screen.getByRole("button", { name: /Clear board and restart/i });
    fireEvent.click(restartBtn);

    // Restart confirm dialog shows
    expect(screen.getByText("Restart Puzzle?")).toBeInTheDocument();
    const confirmRestart = screen.getByRole("button", { name: /Confirm restart puzzle/i });
    fireEvent.click(confirmRestart);

    expect(screen.queryByText("Restart Puzzle?")).not.toBeInTheDocument();
  });

  it("switches tools between Fill and Mark and applies them correctly", () => {
    render(<App />);

    // Play Level 1
    const level1Btn = screen.getByRole("button", { name: /Level 1: Leaf/i });
    fireEvent.click(level1Btn);

    const cell00 = screen.getByRole("gridcell", { name: /Row 1 Column 1/i });

    // Switch to Mark Mode
    const markToolBtn = screen.getByRole("radio", { name: /Use Mark Tool/i });
    fireEvent.click(markToolBtn);

    // Click cell 0,0
    fireEvent.pointerDown(cell00, { button: 0 });
    fireEvent.pointerUp(cell00);

    // Cell should have empty (marked) class
    expect(cell00).toHaveClass("empty");

    // Switch back to Fill Mode
    const fillToolBtn = screen.getByRole("radio", { name: /Use Fill Tool/i });
    fireEvent.click(fillToolBtn);

    // Click cell 0,0 again. Since active tool is Fill, it overrides Mark to Filled.
    fireEvent.pointerDown(cell00, { button: 0 });
    fireEvent.pointerUp(cell00);

    expect(cell00).toHaveClass("filled");
  });

  it("supports Keyboard arrow keys navigation and Space/Enter cell toggling", () => {
    render(<App />);

    // Play Level 1
    const level1Btn = screen.getByRole("button", { name: /Level 1: Leaf/i });
    fireEvent.click(level1Btn);

    const cellGrid = screen.getByRole("grid");
    
    // Target cell 0,0 and focus it
    const cell00 = screen.getByRole("gridcell", { name: /Row 1 Column 1/i });
    act(() => {
      cell00.focus();
    });

    // Press ArrowRight to focus cell 0,1
    fireEvent.keyDown(cellGrid, { key: "ArrowRight" });

    // Press ArrowDown to focus cell 1,1
    fireEvent.keyDown(cellGrid, { key: "ArrowDown" });

    // Cell 1,1 should be focused
    const cell11 = screen.getByRole("gridcell", { name: /Row 2 Column 2/i });
    expect(cell11).toHaveAttribute("tabindex", "0");

    // Press Enter on cell 1,1
    fireEvent.keyDown(cellGrid, { key: "Enter" });

    // Cell 1,1 should become filled
    expect(cell11).toHaveClass("filled");
  });
});
