import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe("storefront interactions", () => {
  it("filters products by search term", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByRole("textbox", { name: "Search products" }), "Saree");
    expect(screen.getByRole("heading", { name: "Saree" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Men Shirt" })).not.toBeInTheDocument();
  });

  it("adds a product to the shopping bag", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Add Women Dress to cart" }));
    expect(screen.getByText("Your bag")).toBeInTheDocument();
    expect(screen.getByText("₹1,299")).toBeInTheDocument();
  });
});