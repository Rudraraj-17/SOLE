export async function placeOrder(order) {
  const res = await fetch(
    "http://localhost:8000/api/orders/place",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify(order)
    }
  );

  return res.json();
}


export async function getUserOrders() {
  const res = await fetch(
    "http://localhost:8000/api/orders",
    {
      method: "GET",
      credentials: "include"
    }
  );

  return res.json();
}