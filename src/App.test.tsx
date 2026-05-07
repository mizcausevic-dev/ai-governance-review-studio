import { render, screen } from "@testing-library/react";
import App from "./App";
import { describe, expect, it } from "vitest";

describe("AI Governance Review Studio", () => {
  it("renders the hero title", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", {
        name: /review model releases, policy risk, and evaluation drift like a real approval board/i
      })
    ).toBeTruthy();
  });

  it("renders release queue and findings content", () => {
    render(<App />);
    expect(screen.getByText(/what still needs human approval/i)).toBeTruthy();
    expect(screen.getByText(/executive board summary prompt/i)).toBeTruthy();
    expect(screen.getByText(/red-team and policy issues/i)).toBeTruthy();
  });
});
