import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { UserTable } from "./UserTable";
import { User } from "../../shared/types/User";
import { useUserContext } from "../../shared/communication/UserContext";

// Mock navigate
const mockNavigate = jest.fn();

// Partial mock react-router-dom to override useNavigate
jest.mock("react-router-dom", () => {
  const actual = jest.requireActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Mock context hook
jest.mock("../../shared/communication/UserContext");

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

describe("UserTable", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseUserContext.mockReturnValue({
      selectedUser: null,
      setSelectedUser: jest.fn(),
    });
  });

  it("navigates and updates context when a row is clicked", () => {
    const onPageChange = jest.fn();

    render(
      <MemoryRouter>
        <UserTable
          users={[mockUser]}
          loading={false}
          page={1}
          pageSize={5}
          total={1}
          onPageChange={onPageChange}
        />
      </MemoryRouter>
    );

    const { setSelectedUser } = mockUseUserContext.mock.results[0].value;

    const row = screen.getByText("Leanne Graham");
    // row is inside table row, clicking text is enough
    fireEvent.click(row);

    expect(setSelectedUser).toHaveBeenCalledWith(mockUser);
    expect(mockNavigate).toHaveBeenCalledWith("/users/1");
  });
});