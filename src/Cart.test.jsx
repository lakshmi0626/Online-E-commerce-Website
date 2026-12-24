import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Cart from "../Cart";

const item = { id: 1, title: "Notebook", price: 200, qty: 2, image: "https://example.com/notebook.jpg" };

describe("Cart", () => {
  it("shows the correct subtotal and updates quantity", async () => {
    const user = userEvent.setup();
    const updateQuantity = vi.fn();
    render(<Cart cart={[item]} setOrderPlaced={vi.fn()} updateQuantity={updateQuantity} removeFromCart={vi.fn()} />);
    expect(screen.getByText("₹400")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Increase Notebook quantity" }));
    expect(updateQuantity).toHaveBeenCalledWith(1, 1);
  });

  it("shows an empty state when there are no items", () => {
    render(<Cart cart={[]} setOrderPlaced={vi.fn()} updateQuantity={vi.fn()} removeFromCart={vi.fn()} />);
    expect(screen.getByText("Your bag is waiting.")).toBeInTheDocument();
  });
});