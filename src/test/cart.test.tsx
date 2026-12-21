import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { CartProvider, useCart } from "@/components/storefront";
import { products } from "@/lib/products";

// Prices come from the catalogue so the tests stay valid when prices are edited.
const beans = products.find((p) => p.id === "araku-coffee-beans")!;
const beansPrice = String(beans.variants.find((v) => v.id === "250g")!.price);

function CartProbe() {
  const { count, subtotal, add, update } = useCart();
  return (
    <div>
      <output aria-label="item count">{count}</output>
      <output aria-label="subtotal">{subtotal}</output>
      <button onClick={() => add("araku-coffee-beans", "250g")}>Add sample coffee</button>
      <button onClick={() => update("araku-coffee-beans", "250g", 0)}>Remove sample coffee</button>
    </div>
  );
}

function renderCart() {
  return render(
    <CartProvider>
      <CartProbe />
    </CartProvider>,
  );
}

describe("sample cart", () => {
  beforeEach(() => localStorage.clear());

  it("adds and removes items while updating the subtotal", () => {
    renderCart();
    fireEvent.click(screen.getByRole("button", { name: "Add sample coffee" }));
    expect(screen.getByLabelText("item count")).toHaveTextContent("1");
    expect(screen.getByLabelText("subtotal")).toHaveTextContent(beansPrice);
    fireEvent.click(screen.getByRole("button", { name: "Remove sample coffee" }));
    expect(screen.getByLabelText("item count")).toHaveTextContent("0");
    expect(screen.getByLabelText("subtotal")).toHaveTextContent("0");
  });

  it("persists cart contents in localStorage", async () => {
    const view = renderCart();
    fireEvent.click(screen.getByRole("button", { name: "Add sample coffee" }));
    await waitFor(() =>
      expect(localStorage.getItem("araku-sample-cart")).toContain("araku-coffee-beans"),
    );
    view.unmount();
    renderCart();
    await waitFor(() => expect(screen.getByLabelText("item count")).toHaveTextContent("1"));
    expect(screen.getByLabelText("subtotal")).toHaveTextContent(beansPrice);
  });
});
