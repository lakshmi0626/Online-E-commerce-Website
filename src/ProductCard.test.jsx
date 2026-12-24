import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductCard from "../ProductCard";

const product = {
  id: 1,
  title: "Canvas Tote",
  price: 799,
  category: "Accessories",
  description: "A practical everyday bag.",
  image: "https://example.com/tote.jpg"
};

describe("ProductCard", () => {
  it("renders product information and adds the selected product to the bag", async () => {
    const user = userEvent.setup();
    const addToCart = vi.fn();
    render(<ProductCard product={product} addToCart={addToCart} />);

    expect(screen.getByRole("heading", { name: "Canvas Tote" })).toBeInTheDocument();
    expect(screen.getByText("₹799")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Add Canvas Tote to cart" }));
    expect(addToCart).toHaveBeenCalledWith(product);
  });
});