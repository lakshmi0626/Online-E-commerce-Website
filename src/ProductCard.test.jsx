import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductCard from "../ProductCard";

const product = { id: 1, title: "Canvas Tote", price: 799, stock: 3, category: "Accessories", description: "An everyday bag", image: "https://example.com/tote.jpg" };

describe("ProductCard", () => {
  it("renders details and calls add-to-cart", async () => {
    const user = userEvent.setup();
    const addToCart = vi.fn();
    render(<ProductCard product={product} addToCart={addToCart} />);
    expect(screen.getByText("Only 3 left")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Add Canvas Tote to cart" }));
    expect(addToCart).toHaveBeenCalledWith(product);
  });
  it("disables adding an out-of-stock item", () => {
    render(<ProductCard product={{ ...product, stock: 0 }} addToCart={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Add Canvas Tote to cart" })).toBeDisabled();
  });
});
