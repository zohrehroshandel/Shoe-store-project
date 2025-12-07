export async function searchSneakersByName(searchTerm, page = 1, limit = 20) {
  const token = localStorage.getItem("authToken");

  const url = `http://localhost:3000/sneaker?page=${page}&limit=${limit}&search=${encodeURIComponent(searchTerm)}`;

  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error(await res.text());

  const data = await res.json();
  const sneakers = Array.isArray(data) ? data : data.data || [];

  // فقط بر اساس name فیلتر کن
  return sneakers.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
}