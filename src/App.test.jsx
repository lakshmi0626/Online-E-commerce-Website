import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

afterEach(() => { cleanup(); window.localStorage.clear(); });

describe("Mega Store", () => {
  it("filters products by search", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByRole("textbox", { name: "Search products" }), "Saree");
    expect(screen.getByRole("heading", { name: "Saree" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Men Shirt" })).not.toBeInTheDocument();
  });
  it("adds an available product to the bag", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Add Women Dress to cart" }));
    expect(screen.getByText("Your bag (1)")).toBeInTheDocument();
    expect(screen.getByText("₹1,299")).toBeInTheDocument();
  });
});
