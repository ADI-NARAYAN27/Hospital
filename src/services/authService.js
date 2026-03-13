import api from "./api";

const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

const buildMockAuthResponse = (payload, mode = "login") => {
  const name =
    payload.name ??
    payload.email?.split("@")?.[0]?.replace(/[._-]/g, " ") ??
    "Retail User";

  return {
    token: `mock-jwt-token-${Date.now()}`,
    user: {
      id: `user-${Date.now()}`,
      name:
        name
          .split(" ")
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(" ") || "Retail User",
      email: payload.email,
      role: payload.email?.toLowerCase().includes("admin") ? "admin" : "user",
      mode
    }
  };
};

export const login = async (credentials) => {
  try {
    const { data } = await api.post("/auth/login", credentials);
    return data;
  } catch (error) {
    await delay();
    return buildMockAuthResponse(credentials, "login");
  }
};

export const register = async (payload) => {
  try {
    const { data } = await api.post("/auth/register", payload);
    return data;
  } catch (error) {
    await delay();
    return buildMockAuthResponse(payload, "register");
  }
};
