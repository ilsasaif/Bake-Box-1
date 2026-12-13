
const products = [
  { id: 1, name: "Brownies", price: 450, inStock: true, left: 12, description: "Box of 6, fudgy and warm" },
  { id: 2, name: "Nankhatai", price: 350, inStock: true, left: 8, description: "Box of 12, cardamom flavour" },
  { id: 3, name: "Rolls", price: 500, inStock: false, left: 0, description: "Box of 4, with cream cheese" },
  { id: 4, name: "Cupcakes", price: 400, inStock: true, left: 2, description: "Fresh and delicious cupcakes" },
  { id: 5, name: "Cookies", price: 300, inStock: true, left: 20, description: "Freshly baked cookies" },
];

window.fetch = async function (url) {
    await new Promise(resolve => setTimeout(resolve, 2000));
  if (url.includes("offline")) {
    throw new Error("Network error. Please check your connection.");
  }

  if (url.includes("broken")) {
    return {
      ok: false,
      status: 500,
      json: async () => ({ message: "Server error" }),
    };
  }

  const search = new URL(url, window.location.origin).searchParams.get("search") || "";

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return {
    ok: true,
    status: 200,
    json: async () => filteredProducts,
  };
};
