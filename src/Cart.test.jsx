import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Cart from "../Cart";

describe("Cart", () => {
  it("shows the empty bag message", () => {
    render(<Cart cart={[]} setOrderPlaced={vi.fn()} updateQuantity={vi.fn()} removeFromCart={vi.fn()} />);
    expect(screen.getByText("Your bag is waiting.")).toBeInTheDocument();
  });
  it("shows item subtotal and quantity controls", () => {
    const item = { id: 1, title: "Notebook", price: 200, qty: 2, image: "https://example.com/book.jpg" };
    render(<Cart cart={[item]} setOrderPlaced={vi.fn()} updateQuantity={vi.fn()} removeFromCart={vi.fn()} />);
    expect(screen.getByText("₹400")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Increase Notebook quantity" })).toBeInTheDocument();
  });
});
