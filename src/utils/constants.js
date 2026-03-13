export const STORAGE_KEYS = {
  token: "retail_token",
  user: "retail_user",
  cart: "retail_cart",
  orders: "retail_orders"
};

export const CATEGORIES = ["All", "Pizza", "Cold Drinks", "Breads"];
export const PRODUCTS_PER_PAGE = 6;

export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Menu", path: "/menu" },
  { label: "Orders", path: "/orders" }
];

export const CATEGORY_CARDS = [
  {
    title: "Pizza",
    description: "Stone-baked classics with loaded toppings and fast delivery.",
    accent: "from-blue-100 via-white to-green-50",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Cold Drinks",
    description: "Chilled favorites and sparkling refreshers for every combo.",
    accent: "from-green-100 via-white to-blue-50",
    image:
      "https://images.unsplash.com/photo-1622484212850-eb596d769edc?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Breads",
    description: "Warm, buttery sides that round out every order beautifully.",
    accent: "from-slate-100 via-white to-blue-50",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80"
  }
];

export const demoProducts = [
  {
    id: "pizza-1",
    name: "Margherita",
    category: "Pizza",
    price: 8.99,
    rating: 4.7,
    stock: 24,
    prepTime: "20 mins",
    featured: true,
    description:
      "Classic tomato sauce, creamy mozzarella, fresh basil, and a crisp thin crust.",
    image:
      "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "pizza-2",
    name: "Pepperoni",
    category: "Pizza",
    price: 10.49,
    rating: 4.9,
    stock: 19,
    prepTime: "22 mins",
    featured: true,
    description:
      "Crowd-favorite pizza layered with zesty pepperoni, mozzarella, and rich sauce.",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "pizza-3",
    name: "Farmhouse",
    category: "Pizza",
    price: 11.99,
    rating: 4.8,
    stock: 16,
    prepTime: "24 mins",
    featured: true,
    description:
      "Garden-fresh capsicum, onions, tomatoes, mushrooms, and mozzarella on hand-tossed dough.",
    image:
      "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "drink-1",
    name: "Coca Cola",
    category: "Cold Drinks",
    price: 2.49,
    rating: 4.6,
    stock: 42,
    prepTime: "5 mins",
    featured: false,
    description: "Ice-cold Coca Cola served in a chilled bottle for maximum fizz.",
    image:
      "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "drink-2",
    name: "Sprite",
    category: "Cold Drinks",
    price: 2.29,
    rating: 4.5,
    stock: 37,
    prepTime: "5 mins",
    featured: false,
    description: "Refreshing lemon-lime soda with a crisp finish and cool sparkle.",
    image:
      "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "drink-3",
    name: "Lemon Soda",
    category: "Cold Drinks",
    price: 2.79,
    rating: 4.4,
    stock: 28,
    prepTime: "6 mins",
    featured: true,
    description:
      "House-style lemon soda with tangy citrus, mint, and chilled sparkling water.",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "bread-1",
    name: "Garlic Bread",
    category: "Breads",
    price: 4.99,
    rating: 4.8,
    stock: 31,
    prepTime: "12 mins",
    featured: false,
    description:
      "Golden toasted bread brushed with garlic butter, parsley, and herbs.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "bread-2",
    name: "Cheese Bread",
    category: "Breads",
    price: 5.49,
    rating: 4.9,
    stock: 21,
    prepTime: "14 mins",
    featured: true,
    description:
      "Soft bread baked with melted cheese, herbs, and a lightly crisp crust.",
    image:
      "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "bread-3",
    name: "Butter Bun",
    category: "Breads",
    price: 3.99,
    rating: 4.3,
    stock: 34,
    prepTime: "10 mins",
    featured: false,
    description: "Pillowy soft bun glazed with butter and served warm and fluffy.",
    image:
      "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=900&q=80"
  }
];

export const demoOrders = [
  {
    id: "ORD-1024",
    createdAt: "2026-03-10T12:30:00.000Z",
    status: "Delivered",
    total: 21.47,
    items: [
      { id: "pizza-2", name: "Pepperoni", quantity: 1, price: 10.49 },
      { id: "drink-1", name: "Coca Cola", quantity: 2, price: 2.49 },
      { id: "bread-1", name: "Garlic Bread", quantity: 1, price: 4.99 }
    ],
    address: {
      fullName: "Alex Johnson",
      phone: "+91 9876543210",
      street: "221 Lakeview Road",
      city: "Bengaluru",
      zipCode: "560001"
    }
  },
  {
    id: "ORD-1025",
    createdAt: "2026-03-12T18:10:00.000Z",
    status: "Preparing",
    total: 18.76,
    items: [
      { id: "pizza-1", name: "Margherita", quantity: 1, price: 8.99 },
      { id: "drink-3", name: "Lemon Soda", quantity: 1, price: 2.79 },
      { id: "bread-2", name: "Cheese Bread", quantity: 1, price: 5.49 }
    ],
    address: {
      fullName: "Alex Johnson",
      phone: "+91 9876543210",
      street: "221 Lakeview Road",
      city: "Bengaluru",
      zipCode: "560001"
    }
  }
];

export const revenueData = [
  { name: "Mon", revenue: 220, orders: 18 },
  { name: "Tue", revenue: 310, orders: 24 },
  { name: "Wed", revenue: 280, orders: 22 },
  { name: "Thu", revenue: 420, orders: 30 },
  { name: "Fri", revenue: 510, orders: 37 },
  { name: "Sat", revenue: 630, orders: 44 },
  { name: "Sun", revenue: 590, orders: 41 }
];

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);

export const getStatusClasses = (status) => {
  const normalized = status.toLowerCase();

  if (normalized === "delivered") {
    return "status-badge bg-green-100 text-green-700";
  }

  if (normalized === "preparing") {
    return "status-badge bg-blue-100 text-blue-700";
  }

  if (normalized === "cancelled") {
    return "status-badge bg-red-100 text-red-700";
  }

  return "status-badge bg-amber-100 text-amber-700";
};
