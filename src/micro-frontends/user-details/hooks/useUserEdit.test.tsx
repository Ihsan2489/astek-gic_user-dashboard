import React from "react";
import { renderHook, act } from "@testing-library/react";
import { useUserEdit } from "./useUserEdit";
import { User } from "../../../shared/types/User";

const baseUser: User = {
  id: 1,
  name: "Leanne Graham",
  username: "Bret",
  email: "Sincere@april.biz",
  address: {
    street: "Kulas Light",
    suite: "Apt. 556",
    city: "Gwenborough",
    zipcode: "92998-3874",
    geo: { lat: "0", lng: "0" },
  },
  phone: "1-770-736-8031 x56442",
  website: "hildegard.org",
  company: {
    name: "Romaguera-Crona",
    catchPhrase: "Multi-layered client-server neural-net",
    bs: "harness real-time e-markets",
  },
};

// simple wrapper to use renderHook with a prop
const useHook = (user: User | null) => {
  const { result, rerender } = renderHook(
    ({ u }) => useUserEdit(u),
    { initialProps: { u: user } }
  );
  return { result, rerender };
};

describe("useUserEdit", () => {
  beforeEach(() => {
    localStorage.clear();
    jest.useFakeTimers();
  });

  it("initialises values from user", () => {
    const { result } = useHook(baseUser);

    expect(result.current.values?.name).toBe("Leanne Graham");
  });

  it("validates email and saves to localStorage", async () => {
    const { result } = useHook(baseUser);

    act(() => {
      result.current.updateField("email", "invalid");
    });

    await act(async () => {
      await result.current.save();
    });

    expect(result.current.errors.email).toBe("Invalid email format");

    // fix email
    act(() => {
      result.current.updateField("email", "new@example.com");
    });

    await act(async () => {
      const promise = result.current.save();
      jest.advanceTimersByTime(600); // simulate delay
      await promise;
    });

    const stored = JSON.parse(
      localStorage.getItem("user_edits") || "{}"
    );
    expect(stored[1].email).toBe("new@example.com");
  });
});