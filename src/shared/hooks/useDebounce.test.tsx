import React, { useState } from "react";
import { render, screen, act } from "@testing-library/react";
import { useDebounce } from "./useDebounce";

const TestComponent = ({ value }: { value: string }) => {
  const debounced = useDebounce(value, 200);
  return <div data-testid="debounced">{debounced}</div>;
};

jest.useFakeTimers();

describe("useDebounce", () => {
  it("debounces value changes", () => {
    const { rerender } = render(<TestComponent value="first" />);

    expect(screen.getByTestId("debounced")).toHaveTextContent("first");

    rerender(<TestComponent value="second" />);

    // Immediately still old value
    expect(screen.getByTestId("debounced")).toHaveTextContent("first");

    // After timeout, new value
    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(screen.getByTestId("debounced")).toHaveTextContent("second");
  });
});