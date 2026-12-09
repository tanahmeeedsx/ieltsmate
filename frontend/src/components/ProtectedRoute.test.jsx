
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ProtectedRoute from "./ProtectedRoute";

vi.mock("../context/AuthContext", () => ({
  useAuth: vi.fn(),
}));

describe("ProtectedRoute", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders protected content for authenticated users", () => {
    useAuth.mockReturnValue({
      isAuthenticated: true,
      loading: false,
    });

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={<h1>Dashboard</h1>}
            />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: "Dashboard" })
    ).toBeInTheDocument();
  });

  it("redirects unauthenticated users to login", () => {
    useAuth.mockReturnValue({
      isAuthenticated: false,
      loading: false,
    });

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={<h1>Dashboard</h1>}
            />
          </Route>

          <Route
            path="/login"
            element={<h1>Login Page</h1>}
          />
        </Routes>
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: "Login Page" })
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("heading", { name: "Dashboard" })
    ).not.toBeInTheDocument();
  });

  it("shows loading indicator while authentication is loading", () => {
    useAuth.mockReturnValue({
      isAuthenticated: false,
      loading: true,
    });

    const { container } = render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={<h1>Dashboard</h1>}
            />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(
      container.querySelector(".animate-spin")
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("heading", { name: "Dashboard" })
    ).not.toBeInTheDocument();
  });
});

