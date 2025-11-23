import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { UserList } from "./UserList";
import { UserProvider } from "../../shared/communication/UserContext";
import { fetchUsers } from "../../shared/api/userService";
import { User } from "../../shared/types/User";

jest.mock("../../shared/api/userService", () => ({
  __esModule: true,
  fetchUsers: jest.fn(),
}));

const mockUsers: User[] = [
  {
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
  },
  {
    id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "Shanna@melissa.tv",
    address: {
      street: "Victor Plains",
      suite: "Suite 879",
      city: "Wisokyburgh",
      zipcode: "90566-7771",
      geo: { lat: "0", lng: "0" },
    },
    phone: "010-692-6593 x09125",
    website: "anastasia.net",
    company: {
      name: "Deckow-Crist",
      catchPhrase: "Proactive didactic contingency",
      bs: "synergize scalable supply-chains",
    },
  },
];

const renderWithProviders = () =>
  render(
    <MemoryRouter>
      <UserProvider>
        <UserList />
      </UserProvider>
    </MemoryRouter>
  );

describe("UserList", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders users from the API", async () => {
    (fetchUsers as jest.Mock).mockResolvedValue(mockUsers);

    renderWithProviders();

    // Intro text is visible
    expect(
      screen.getByText(/Search, paginate, and select a user/i)
    ).toBeInTheDocument();

    // Wait for rows to appear
    expect(await screen.findByText("Leanne Graham")).toBeInTheDocument();
    expect(screen.getByText("Ervin Howell")).toBeInTheDocument();
  });

  it("filters users when searching", async () => {
    (fetchUsers as jest.Mock).mockResolvedValue(mockUsers);

    renderWithProviders();

    await screen.findByText("Leanne Graham");

    const searchInput = screen.getByPlaceholderText(
      /Search by name, username, or email/i
    );
    fireEvent.change(searchInput, { target: { value: "Ervin" } });

    // After debounce + filter only Ervin should remain
    await waitFor(() => {
      expect(screen.queryByText("Leanne Graham")).not.toBeInTheDocument();
      expect(screen.getByText("Ervin Howell")).toBeInTheDocument();
    });
  });

  it("shows an error message when API fails", async () => {
    (fetchUsers as jest.Mock).mockRejectedValue(new Error("Network error"));

    renderWithProviders();

    expect(
      await screen.findByText(/Failed to load users/i)
    ).toBeInTheDocument();
  });
});