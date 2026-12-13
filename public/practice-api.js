
const products = [
  { id: 1, name: "Brownies", price: 450, inStock: true, left: 12, description: "Box of 6, fudgy and warm" },
  { id: 2, name: "Nankhatai", price: 350, inStock: true, left: 8, description: "Box of 12, cardamom flavour" },
  { id: 3, name: "Rolls", price: 500, inStock: false, left: 0, description: "Box of 4, with cream cheese" },
  { id: 4, name: "Cupcakes", price: 400, inStock: true, left: 2, description: "Fresh and delicious cupcakes" },
  { id: 5, name: "Cookies", price: 300, inStock: true, left: 20, description: "Freshly baked cookies" },
];

const courses = [
  { id: 1, title: "HTML and CSS Basics", category: "Web", hours: 10, price: 0 },
  { id: 2, title: "React for Beginners", category: "Web", hours: 20, price: 1500 },
  { id: 3, title: "JavaScript Fundamentals", category: "Programming", hours: 15, price: 1000 },
  { id: 4, title: "C Programming", category: "Programming", hours: 18, price: 1200 },
  { id: 5, title: "Data Analysis Basics", category: "Data", hours: 12, price: 2000 },
  { id: 6, title: "Python for Data Science", category: "Data", hours: 25, price: 2500 },
  { id: 7, title: "UI/UX Design", category: "Design", hours: 14, price: 0 },
  { id: 8, title: "Graphic Design Basics", category: "Design", hours: 16, price: 1800 },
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

  const parsedUrl = new URL(url, window.location.origin);

  if (parsedUrl.pathname.includes("/courses")) {
    const category = parsedUrl.searchParams.get("category");

    const filteredCourses = category
      ? courses.filter(course => course.category === category)
      : courses;

    return {
      ok: true,
      status: 200,
      json: async () => filteredCourses,
    };
  }

  if (parsedUrl.pathname.includes("/products")) {
    const search = parsedUrl.searchParams.get("search") || "";

    const filteredProducts = products.filter(product =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );

    return {
      ok: true,
      status: 200,
      json: async () => filteredProducts,
    };
  }

  return {
    ok: false,
    status: 404,
    json: async () => ({ message: "Not found" }),
  };
};
