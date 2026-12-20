import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import LoginPage from "./LoginPage";

function renderLogin() {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/users" element={<p>Users page</p>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe("LoginPage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows an error when the phone number is empty", async () => {
    renderLogin();
    await userEvent.click(screen.getByRole("button", { name: "Login" }));
    expect(screen.getByText("Phone number is required")).toBeInTheDocument();
  });

  it("asks for a country code when the number has no +", async () => {
    renderLogin();
    await userEvent.type(screen.getByLabelText("Phone number"), "0712345678");
    await userEvent.click(screen.getByRole("button", { name: "Login" }));
    expect(
      screen.getByText("Start with a country code, e.g. +254")
    ).toBeInTheDocument();
  });

  it("logs in with the correct number and opens the users page", async () => {
    renderLogin();
    await userEvent.type(screen.getByLabelText("Phone number"), "+254712345678");
    await userEvent.click(screen.getByRole("button", { name: "Login" }));
    expect(await screen.findByText("Users page")).toBeInTheDocument();
  });
});