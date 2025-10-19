import cookie from "cookiejs";

const updateBook = async (bookId, data) => {
  const token = cookie.get("token");
  await fetch(`http://localhost:3000/book/${bookId}`, {
    method: "PUT",
    body: JSON.stringify(data),
    headers: {
      accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export default updateBook;
