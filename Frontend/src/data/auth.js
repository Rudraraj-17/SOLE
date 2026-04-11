export async function getCurrentUser() {
  const res = await fetch("http://localhost:8000/api/users/me", {
    credentials: "include"
  });

  if (!res.ok) return null;

  return res.json();
}

export async function logoutUser() {
  await fetch("http://localhost:8000/api/users/logout", {
    method: "POST",
    credentials: "include"
  });
}