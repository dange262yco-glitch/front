export async function onRequestPost({ request }) {
  const body = await request.json();

  return fetch("https://beckend-e88y.onrender.com/save-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
}
