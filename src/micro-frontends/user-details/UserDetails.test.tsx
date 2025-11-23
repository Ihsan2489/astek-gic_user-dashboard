import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { UserDetails } from "./UserDetails";
import { useUserContext } from "../../shared/communication/UserContext";
import { User } from "../../shared/types/User";

// 🔹 Only mock useUserContext, not useUserEdit
jest.mock("../../shared/communication/UserContext", () => ({
  useUserContext: jest.fn(),
}));

const mockUseUserContext = useUserContext as jest.MockedFunction<
  typeof useUserContext
>;

const mockUser: User = {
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

const setup = (route = "/users/1") =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route path="/users/:id" element={<UserDetails />} />
      </Routes>
    </MemoryRouter>
  );

describe("UserDetails", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  it("shows warning when no user is selected in context", () => {
    mockUseUserContext.mockReturnValue({
      selectedUser: null,
      setSelectedUser: jest.fn(),
    });

    setup();

    expect(screen.getByText(/No user selected/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Please go back to the list and select a user/i)
    ).toBeInTheDocument();
  });

  it("renders details and allows submitting the form", async () => {
    mockUseUserContext.mockReturnValue({
      selectedUser: mockUser,
      setSelectedUser: jest.fn(),
    });

    setup();

    // Wait for the form to appear based on value
    const nameInput = await screen.findByDisplayValue("Leanne Graham");
    const emailInput = screen.getByDisplayValue("Sincere@april.biz");

    expect(nameInput).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();

    expect(
      screen.getByText(/Romaguera-Crona – Multi-layered client-server neural-net/i)
    ).toBeInTheDocument();

    const saveButton = screen.getByRole("button", { name: /save/i });
    fireEvent.click(saveButton);
  });
});