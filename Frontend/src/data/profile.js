// 🔐 LOGIN USER
export const loginUser = async (email, password) => {
  const res = await fetch("http://localhost:8000/api/users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    credentials: "include", // 🔥 IMPORTANT (session cookie)
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};

// 👤 GET CURRENT USER
export const getCurrentUser = async () => {
  try {
    const res = await fetch("http://localhost:8000/api/users/me", {
      credentials: "include"
    });

    if (!res.ok) return null;

    return await res.json();
  } catch {
    return null;
  }
};

// 🚪 LOGOUT USER
export const logoutUser = async () => {
  await fetch("http://localhost:8000/api/users/logout", {
    method: "POST",
    credentials: "include"
  });
};